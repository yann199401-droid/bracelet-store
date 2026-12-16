const target = process.argv[2] || 'https://myzenbeads.com'
const base='https://myzenbeads.com'
async function get(path){
 const res=await fetch(target+path,{signal:AbortSignal.timeout(20000),redirect:'manual'})
 if(res.status!==200)throw Error(String(res.status))
 return res.text()
}
const paths=[...new Set([... (await get('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1].slice(base.length)))]
const rows=[],queue=[...paths]
async function worker(){
 while(queue.length){
 const path=queue.shift()
 try{
 const html=await get(path)
 const tags=name=>html.match(new RegExp('<'+name+'\\b[^>]*>','gi'))||[]
 const attr=(s,k)=>s?.match(new RegExp(' '+k+'="([^"]*)"','i'))?.[1]
 const links=tags('link')
 const canonical=attr(links.find(x=>x.includes('rel="canonical"')),'href')
 const href=x=>new URL(attr(x,'href')||'',base+path)
 rows.push({path,title:html.match(/<title>(.*?)<\/title>/)?.[1],description:attr(tags('meta').find(x=>x.includes('name="description"')),'content'),canonical,h1:tags('h1').length,missingAlt:tags('img').filter(x=>attr(x,'alt')===undefined).length,noindex:tags('meta').some(x=>/name="robots".*noindex/.test(x)),alternates:links.filter(x=>attr(x,'hreflang')).map(x=>href(x).pathname+href(x).search),internal:[...new Set(tags('a').map(href).filter(u=>u.origin===base).map(u=>u.pathname+(u.pathname==="/archive"?u.search:"")))]})
 }catch(e){rows.push({path,error:e.message})}
 }
}
await Promise.all(Array.from({length:4},worker))
const duplicates=k=>rows.filter(r=>r[k]&&rows.some(s=>s!==r&&s[k]===r[k])).map(r=>r.path)
console.log(JSON.stringify({count:paths.length,errors:rows.filter(r=>r.error),issues:rows.filter(r=>!r.error&&(!r.title||!r.description||r.h1!==1||r.noindex||r.missingAlt||r.canonical!==base+r.path)).map(r=>[r.path,r.h1,r.canonical,r.missingAlt,r.noindex,!!r.description]),duplicateTitles:duplicates('title'),duplicateDescriptions:duplicates('description'),orphans:paths.filter(p=>!rows.some(r=>r.path!==p&&r.internal?.includes(p))),nonreciprocal:rows.flatMap(r=>r.alternates?.filter(a=>!rows.find(s=>s.path===a)?.alternates?.includes(r.path)).map(a=>[r.path,a])||[]),rows},null,2))
