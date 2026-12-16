// Store only a channel label and time in this tab. Never store a search URL or query.
const key = 'mzb-search-visit-v2'
export function rememberSearchVisit() {
  try {
    const params = new URLSearchParams(location.search)
    const ref = document.referrer && new URL(document.referrer)
    const tag = params.get('utm_source')?.toLowerCase()
    const channel = tag === 'chatgpt.com' || (!tag && ref?.hostname === 'chatgpt.com') ? 'chatgpt.com'
      : !tag && !['gclid','gbraid','wbraid'].some(k=>params.has(k)) && /^((www|m)\.)?google\.(com|co\.jp|co\.kr|com\.tw|co\.th|com\.hk|co\.uk|ca|com\.au)$/.test(ref?.hostname) ? 'google-referral' : ''
    if (channel) sessionStorage.setItem(key, JSON.stringify({channel, time:Date.now()}))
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
