import crypto from 'crypto'
import https from 'https'
import fs from 'fs'

const SITE_URL = 'https://carencure.com.au'
const HOST = 'carencure.com.au'
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'DA5104495A63BDB0DC26BCB169A94A40'
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`

// Google credentials are loaded exclusively from environment secrets (never hardcoded).
function loadGoogleCreds() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      const parsed = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON)
      if (parsed.client_email && parsed.private_key) {
        return { client_email: parsed.client_email, private_key: parsed.private_key }
      }
    } catch (err) {
      console.error('✗ Failed to parse GOOGLE_SERVICE_ACCOUNT_JSON:', err.message)
      return null
    }
  }

  const credPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
  if (credPath && fs.existsSync(credPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(credPath, 'utf8'))
      if (parsed.client_email && parsed.private_key) {
        return { client_email: parsed.client_email, private_key: parsed.private_key }
      }
    } catch (err) {
      console.error(`✗ Failed to read credentials from ${credPath}:`, err.message)
      return null
    }
  }

  return null
}

// Extract all verified URLs from app/sitemap.ts and lib/funded-pages.ts
function getAllSiteUrls() {
  const sitemapCode = fs.readFileSync('app/sitemap.ts', 'utf8')

  const staticMatches = [...sitemapCode.matchAll(/url:\s*[`"']([^`"']+)[`"']/g)]
    .map((m) => m[1].replace('${BASE_URL}', SITE_URL))

  const suburbsMatch = sitemapCode.match(/const suburbs = \[([\s\S]*?)\]/)
  const suburbs = suburbsMatch
    ? [...suburbsMatch[1].matchAll(/'([^']+)'/g)].map((m) => `${SITE_URL}/locations/${m[1]}`)
    : []

  const blogMatch = sitemapCode.match(/const blogSlugs = \[([\s\S]*?)\]/)
  const blogs = blogMatch
    ? [...blogMatch[1].matchAll(/'([^']+)'/g)].map((m) => `${SITE_URL}/blog/${m[1]}`)
    : []

  const fundedPagesCode = fs.readFileSync('lib/funded-pages.ts', 'utf8')
  const fundedMatches = [...fundedPagesCode.matchAll(/slug:\s*'([^']+)',\s*hub:\s*'([^']+)'/g)]
    .map((m) => `${SITE_URL}/${m[2] === 'sah' ? 'support-at-home' : 'ndis-nursing'}/${m[1]}`)

  return Array.from(new Set([SITE_URL, ...staticMatches, ...fundedMatches, ...suburbs, ...blogs]))
    .filter((u) => u.startsWith(SITE_URL) && !u.includes('${'))
}

function httpRequest(url, options, postData) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let body = ''
      res.on('data', (chunk) => (body += chunk))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }))
    })
    req.on('error', reject)
    if (postData) req.write(postData)
    req.end()
  })
}

// ── 1. Submit to IndexNow (Bing, Yandex, Seznam, Naver, etc.) ────────────────
async function submitToIndexNow(urlList) {
  console.log(`\n--- 1. Submitting ${urlList.length} URLs to IndexNow ---`)
  const batchSize = 10000

  for (let i = 0; i < urlList.length; i += batchSize) {
    const batch = urlList.slice(i, i + batchSize)
    const payload = JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList: batch,
    })

    try {
      const res = await httpRequest(
        'https://api.indexnow.org/indexnow',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Content-Length': Buffer.byteLength(payload),
          },
        },
        payload
      )
      console.log(`IndexNow Status: ${res.status}`)
      if (res.status === 200 || res.status === 202) {
        console.log(`✓ Successfully submitted ${batch.length} URLs to IndexNow!`)
      } else {
        console.warn(`⚠ IndexNow response: ${res.body}`)
      }
    } catch (err) {
      console.error('IndexNow submission error:', err.message)
    }
  }
}

// ── 2. Google OAuth Token Helper ──────────────────────────────────────────────
function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
}

async function getGoogleAccessToken(creds) {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'RS256', typ: 'JWT' }
  const claimSet = {
    iss: creds.client_email,
    scope: 'https://www.googleapis.com/auth/indexing https://www.googleapis.com/auth/webmasters',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  }

  const encodedHeader = base64UrlEncode(JSON.stringify(header))
  const encodedClaimSet = base64UrlEncode(JSON.stringify(claimSet))
  const signInput = `${encodedHeader}.${encodedClaimSet}`

  const signer = crypto.createSign('RSA-SHA256')
  signer.update(signInput)
  const signature = base64UrlEncode(signer.sign(creds.private_key))

  const jwt = `${signInput}.${signature}`
  const postData = `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${jwt}`

  const res = await httpRequest(
    'https://oauth2.googleapis.com/token',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
      },
    },
    postData
  )

  const tokenData = JSON.parse(res.body)
  if (!tokenData.access_token) {
    throw new Error(`Failed to get Google access token: ${res.body}`)
  }
  return tokenData.access_token
}

// ── 3. Ping Google Search Console Sitemap & Submit Indexing API ───────────────
async function submitSitemapToGsc(accessToken) {
  console.log('\n--- 2. Submitting Sitemap to Google Search Console ---')
  const siteProp = encodeURIComponent(`sc-domain:${HOST}`)
  const feedPath = encodeURIComponent(SITEMAP_URL)
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${siteProp}/sitemaps/${feedPath}`

  try {
    const res = await httpRequest(endpoint, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Length': 0,
      },
    })
    console.log(`GSC Sitemap PUT Status: ${res.status}`)
    if (res.status === 204 || res.status === 200) {
      console.log(`✓ Sitemap ${SITEMAP_URL} submitted cleanly to Search Console!`)
    } else {
      console.warn(`⚠ GSC Sitemap response: ${res.body}`)
    }
  } catch (err) {
    console.error('GSC Sitemap submission error:', err.message)
  }
}

async function submitToGoogle(urlList) {
  const creds = loadGoogleCreds()
  if (!creds) {
    console.log('\nℹ GOOGLE_SERVICE_ACCOUNT_JSON not set — skipping Google Search Console & Indexing API steps.')
    return
  }

  let accessToken
  try {
    accessToken = await getGoogleAccessToken(creds)
    console.log('\n✓ Successfully authenticated with Google OAuth!')
  } catch (err) {
    console.error('✗ Google Authentication failed:', err.message)
    return
  }

  await submitSitemapToGsc(accessToken)

  console.log('\n--- 3. Submitting URLs to Google Indexing API ---')
  let successCount = 0
  for (let i = 0; i < urlList.length; i++) {
    const url = urlList[i]
    const payload = JSON.stringify({
      url,
      type: 'URL_UPDATED',
    })

    try {
      const res = await httpRequest(
        'https://indexing.googleapis.com/v3/urlNotifications:publish',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
            'Content-Length': Buffer.byteLength(payload),
          },
        },
        payload
      )

      if (res.status === 200) {
        successCount++
        process.stdout.write(`[${i + 1}/${urlList.length}] ✓ ${url.replace(SITE_URL, '') || '/'}\n`)
      } else if (res.status === 429 || res.body.includes('RESOURCE_EXHAUSTED')) {
        console.log(`\nℹ Google daily quota limit reached. Remaining URLs will be submitted in tomorrow's automated run.`)
        break
      } else {
        console.log(`[${i + 1}/${urlList.length}] ⚠ [${res.status}] ${url}: ${res.body}`)
      }
    } catch (err) {
      console.error(`✗ Error indexing ${url}:`, err.message)
    }

    await new Promise((r) => setTimeout(r, 60))
  }
  console.log(`\nGoogle Indexing Complete: ${successCount}/${urlList.length} URLs submitted successfully.`)
}

async function main() {
  const allUrls = getAllSiteUrls()
  console.log('====================================================')
  console.log('Care N Cure Full-Site Fast-Track Indexing Submission')
  console.log(`Time: ${new Date().toISOString()}`)
  console.log(`Total Verified Site URLs: ${allUrls.length}`)
  console.log('====================================================')

  await submitToIndexNow(allUrls)
  await submitToGoogle(allUrls)
}

main().catch(console.error)
