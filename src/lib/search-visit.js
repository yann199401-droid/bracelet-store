// Only retain the tagged channel and timestamp, never the referring URL.
const key = 'mzb-search-visit'
export function rememberSearchVisit() {
  try {
    const tag = new URLSearchParams(window.location.search).get('utm_source')
    if (tag === 'chatgpt.com') sessionStorage.setItem(key, String(Date.now()))
    else if (tag || (document.referrer && new URL(document.referrer).origin !== location.origin)) sessionStorage.removeItem(key)
  } catch { /* Storage may be disabled. */ }
}

export function searchChannel() {
  try {
    const age = Date.now() - Number(sessionStorage.getItem(key))
    if (age >= 0 && age < 30 * 60 * 1000) return 'chatgpt.com'
  } catch { /* Keep the form available without storage. */ }
}
