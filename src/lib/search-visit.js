// Store only a channel label and time in this tab. Never store a search URL or query.
const key = 'mzb-search-visit-v2'
export async function rememberSearchVisit() {
  try {
    const params = new URLSearchParams(location.search)
    const ref = document.referrer && new URL(document.referrer)
    const tag = params.get('utm_source')?.toLowerCase()
    const channel = tag === 'chatgpt.com' || (!tag && ref?.hostname === 'chatgpt.com') ? 'chatgpt.com'
      : !tag && !['gclid','gbraid','wbraid'].some(k=>params.has(k)) && /^((www|m)\.)?google\.(com|co\.jp|co\.kr|com\.tw|co\.th|com\.hk|co\.uk|ca|com\.au)$/.test(ref?.hostname) ? 'google-referral' : ''
    if (channel) {
      if (searchChannel() === channel) return
      const time = Date.now()
      sessionStorage.setItem(key, JSON.stringify({channel,time}))
      const result = await fetch('/api/search-visit',{method:'POST',headers:{'X-Visit-Channel':channel},keepalive:true})
      if (result.ok && JSON.parse(sessionStorage.getItem(key)||'{}').time===time)
        sessionStorage.setItem(key,JSON.stringify({channel,time,counted:true}))
    }
    else if (tag || (ref && ref.origin !== location.origin)) sessionStorage.removeItem(key)
  } catch { /* Storage may be disabled. */ }
}

export function searchChannel() {
  try {
    const {time, channel} = JSON.parse(sessionStorage.getItem(key) || '{}')
    const age = Date.now() - time
    if (age >= 0 && age < 1800000 && ['google-referral','chatgpt.com'].includes(channel)) return channel
  } catch { /* Keep the inquiry form available without storage. */ }
}

export function visitCounted() {
  try { return !!searchChannel() && JSON.parse(sessionStorage.getItem(key)).counted === true }
  catch { return false }
}
