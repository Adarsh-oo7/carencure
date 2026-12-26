import test from 'node:test'
import assert from 'node:assert/strict'
import { changedUrls, ownershipKey, submit } from './submit-indexing.mjs'
const url = 'https://carencure.com.au/private-nursing'
const xml = `<urlset><url><loc>${url}</loc></url></urlset>`
const key = '0123456789abcdef0123456789abcdef'
test('exact sitemap and deduplication', () => assert.deepEqual(changedUrls(`${url}\n${url}`, xml), [url]))
for (const candidate of ['', 'https://other.example/', `${url}?a=1`, `${url}#x`, 'https://carencure.com.au/unknown', 'https://carencure.com.au.evil.example/']) {
  test(`reject invalid or non-sitemap URL ${candidate}`, () => assert.throws(() => changedUrls(candidate, xml)))
}
test('tracked public ownership file matches', () => assert.match(ownershipKey(), /^[a-f0-9]{32}$/i))
test('submit only changed URL after sitemap and ownership checks', async () => {
 const calls=[]
 const fetcher=async (target, opts)=>{ calls.push([target,opts]); return new Response(calls.length===1?xml:calls.length===2?key:'', {status:200}) }
 assert.equal(await submit(`${url}\n${url}`,{key,fetcher}),1)
 assert.equal(calls.length,3)
 assert.equal(calls[2][0],'https://api.indexnow.org/indexnow')
 assert.deepEqual(JSON.parse(calls[2][1].body).urlList,[url])
})
test('bad ownership prevents notification',async()=>{
 let calls=0
 await assert.rejects(submit(url,{key,fetcher:async()=>new Response(++calls===1?xml:'wrong',{status:200})}),/ownership/)
 assert.equal(calls,2)
})
test('service response errors are failures', async()=>{
 let calls=0
 await assert.rejects(submit(url,{key,fetcher:async()=>{calls++;return new Response(calls===1?xml:calls===2?key:'', {status:calls===3?429:200})}}),/429/)
})
