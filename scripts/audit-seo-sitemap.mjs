// Production smoke test. Node 22+, no credentials or dependencies.
import assert from "node:assert/strict"

const origin = "https://www.posadzkizywiczne.com"
const request = url => fetch(url, {redirect:"manual", signal:AbortSignal.timeout(25000)})
const map = await request(origin + "/sitemap.xml")
assert.equal(map.status, 200)
const urls = [...(await map.text()).matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(m => new URL(m[1].replaceAll("&amp;", "&")))
assert.ok(urls.length && urls.length <= 2000)
assert.equal(new Set(urls.map(url => url.href)).size, urls.length)
for (const url of urls) assert.equal(url.origin, origin)

async function check(url) {
  const response = await request(url)
  if (response.status !== 200) {
    await response.body?.cancel()
    return [response.status, response.headers.get("location")]
  }
  if (!response.headers.get("content-type")?.includes("text/html")) return ["expected HTML"]
  const html = await response.text()
  const tags = html.match(/<(?:meta|link)\b[^>]*>/gi) || []
  const links = tags.filter(t => /\brel=["']canonical["']/i.test(t))
  const href = links[0]?.match(/\bhref=["']([^"']+)/i)?.[1]
  if (links.length !== 1 || !href || new URL(href, url).href !== url.href) return ["canonical", href]
  if (/noindex|\bnone\b/i.test(response.headers.get("x-robots-tag") || "") ||
      tags.some(t => /name=["'](?:googlebot|robots)["']/i.test(t) && /noindex|\bnone\b/i.test(t))) return ["noindex"]
}
const queue = [...urls]
let errors = 0
await Promise.all(Array.from({length: 4}, async () => {
  while (queue.length) {
    const url = queue.shift()
    const result = await check(url).catch(e => [e.message])
    if (result) {
      console.log(url.pathname, JSON.stringify(result))
      errors++
    }
  }
}))
console.log("URLs:", urls.length, "errors:", errors)
if (errors) process.exitCode = 1
