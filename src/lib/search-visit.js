import { channels, channelFrom, entryFor, focusChannels } from './channels.mjs'

const key = 'mzb-search-visit-v2'
const ttl = 30*60*1000
function current() {
  try {
    const visit=JSON.parse(sessionStorage.getItem(key)||'null')
    const age=Date.now()-visit?.time
    if(age>=0 && age<ttl && channels.includes(visit.channel))return visit
  } catch { /* Storage may be unavailable */ }
}

export async function rememberSearchVisit(referrer=document.referrer) {
  try {
    const incoming=channelFrom(new URLSearchParams(location.search),referrer,location.origin)
    const previous=current()
    const channel=incoming||previous?.channel||'direct'
    if(previous?.channel===channel)return
    const time=Date.now()
    sessionStorage.setItem(key,JSON.stringify({channel,time}))
    const headers={'X-Visit-Channel':channel}
    if(focusChannels.includes(channel))headers['X-Visit-Entry']=entryFor(location.pathname)
    const result=await fetch('/api/search-visit',{method:'POST',headers,keepalive:true})
    const receipt=result.ok && result.json ? (await result.json()).receipt : null
    const saved=current()
    if(result.ok && saved?.time===time && saved.channel===channel)
      sessionStorage.setItem(key,JSON.stringify({channel,time,counted:true,receipt}))
  } catch { /* Counting cannot block an inquiry. */ }
}

export function searchChannel() { return current()?.channel||'' }
export function visitCounted() { return !!current()?.counted }

export function visitReceipt() { return current()?.receipt || null }
