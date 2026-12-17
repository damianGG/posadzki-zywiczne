export function classify(url: URL, referrer: string) {
  const p = url.searchParams
  const medium = (p.get('utm_medium') || '').toLowerCase()
  const source = (p.get('utm_source') || '').toLowerCase()
  if (p.has('gclid') || p.has('gbraid') || p.has('wbraid') || /^(cpc|ppc|paid|paid_social|display)$/.test(medium)) return 'paid'
  if (['google_profile', 'gbp', 'google_maps', 'gmb'].includes(source)) return 'profile'
  if (source) return source === 'google' && medium === 'organic' ? 'search' : 'campaign'
  if (medium || p.has('utm_campaign')) return 'campaign'
  try {
    const host = new URL(referrer).hostname
    if (/^maps\.google\.(pl|com)$/.test(host)) return 'profile'
    if (/^(www\.)?google\.(pl|com)$/.test(host)) return 'search'
    if (host !== url.hostname) return 'referral'
  } catch {}
  return 'unknown'
}

// Keep only the public landing path and channel for this tab, without cookies or a visitor ID.
export function entry(submitting = false) {
  const u = new URL(window.location.href)
  const path = /^\/[a-z0-9/-]{0,180}$/.test(u.pathname) && !/^\/(admin|api|private)(\/|$)/.test(u.pathname) ? u.pathname : '/'
  const channel = classify(u, document.referrer)
  const current = { path, channel, at: Date.now() }
  try {
    const key = 'floor-entry-v1'
    const old = JSON.parse(sessionStorage.getItem(key) || 'null')
    const campaign = ['utm_source','utm_medium','utm_campaign','gclid','gbraid','wbraid'].some(k => u.searchParams.has(k))
    const internal = !document.referrer || new URL(document.referrer).origin === u.origin
    // document.referrer still points to Google after Next.js client navigation.
    if (old && (internal || submitting) && !campaign && current.at >= old.at && current.at - old.at < 1800000) return { path: String(old.path), channel: String(old.channel) }
    sessionStorage.setItem(key, JSON.stringify(current))
  } catch {}
  return { path, channel }
}
