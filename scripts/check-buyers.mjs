import assert from 'node:assert/strict'
const base = process.argv[2] || 'https://myzenbeads.com'
async function read(path) {
  const res = await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(25000)})
  assert.equal(res.status,200,path)
  return res.text()
}
const map=await read('/sitemap.xml')
let count=0
for (const key of ['temples','yoga-studios','meditation-centers','restaurants']) {
  const path='/wholesale/'+key
  assert(map.includes(path))
  const html=await read(path)
  const links=[...html.matchAll(/href="([^"]+\?from=%2Fwholesale%2F[^"]+)"/g)].map(m=>new URL(m[1],base))
  assert.equal(links.length,key==='meditation-centers'?2:3,path)
  for (const u of links) {
    assert.equal(u.searchParams.get('from'),path)
    const target=await read(u.pathname+u.search)
    assert(u.hash ? target.includes('id="'+u.hash.slice(1)+'"') : target.includes('from='+encodeURIComponent(path)),u.href)
    count++
  }
}
for (const slug of ['tray-reach','bowl-shelf']) {
  const path='/blog/measurements/'+slug
  const html=await read(path)
  assert(map.includes(path) && html.includes('<table') && html.includes('No independent fit test') && html.includes('"@type":"Article"'))
}
for(const path of ['/api/admin/analytics','/api/admin/inquiries']) assert.equal((await fetch(base+path)).status,401)
console.log('Validated four pages, '+count+' product links, two articles and admin access checks')
