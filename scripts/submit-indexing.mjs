import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const SITE = 'https://carencure.com.au'
const HOST = new URL(SITE).hostname
// IndexNow keys are public ownership markers, not authentication secrets.
const INDEXNOW_KEY = 'DA5104495A63BDB0DC26BCB169A94A40'
export function changedUrls(input, xml) {
  const known = new Set([...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => m[1].trim()))
  const urls = [...new Set(input.split(/\s+/).filter(Boolean))]
  if (!urls.length || urls.length > 10000) throw new Error('Provide 1–10000 explicitly changed URLs')
  for (const url of urls) {
    const p = new URL(url)
    if (p.origin !== SITE || p.username || p.password || p.search || p.hash || !known.has(url)) throw new Error('Each URL must be an exact same-origin sitemap URL')
  }
  return urls
}
export function ownershipKey(directory = 'public') {
  if (readFileSync(`${directory}/${INDEXNOW_KEY}.txt`, 'utf8').trim() !== INDEXNOW_KEY) throw new Error('Ownership file mismatch')
  return INDEXNOW_KEY
}
export async function submit(input, { fetcher = fetch, key = ownershipKey() } = {}) {
  const options = { signal: AbortSignal.timeout(30000), redirect: 'error' }
  const feed = await fetcher(`${SITE}/sitemap.xml`, options)
  if (!feed.ok) throw new Error(`Sitemap HTTP ${feed.status}`)
  const urls = changedUrls(input, await feed.text())
  const keyLocation = `${SITE}/${key}.txt`
  const verification = await fetcher(keyLocation, options)
  if (!verification.ok || (await verification.text()).trim() !== key) throw new Error('Live ownership verification unavailable')
  const response = await fetcher('https://api.indexnow.org/indexnow', {
    ...options, method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation, urlList: urls }),
  })
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow HTTP ${response.status}`)
  return urls.length
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const count = await submit(process.env.CHANGED_URLS ?? process.argv.slice(2).join(' '))
    console.log(`IndexNow accepted ${count} changed URLs; indexing is not guaranteed.`)
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
