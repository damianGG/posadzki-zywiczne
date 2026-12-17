import assert from "node:assert/strict"
import { createTsLoader } from "./test-ts-loader.mjs"
const load = createTsLoader({})
const { measuredArea, portfolioStats } = load("lib/portfolio-stats.ts")
for (const x of ["", "0", "8-15 m²", "2x20", "12 mb", "-5", "150 + 20"]) assert.equal(measuredArea(x), null)
assert.equal(measuredArea(" 32,5 m² "),32.5)
const projects = [20,30,40,50,100].map((area,i)=>({
  slug:"crm-test-"+i, category:"garaze", date:"2026-10-12", details:{surface:String(area)},images:{main:"x"}
}))
assert.equal(portfolioStats(projects.slice(1)),null)
const stats=portfolioStats([...projects, projects[0], {...projects[0],slug:"no-area",details:{surface:""}},
  {...projects[0],slug:"no-image",images:{main:""}}, {...projects[0],slug:"other",category:"esd"}],"garaze")
assert.deepEqual([stats.count,stats.total,stats.sum,stats.median,stats.min,stats.max],[5,6,240,40,20,100])
assert.equal(portfolioStats([...projects,{...projects[4],slug:"extra"}]).median,45)

const {entry} = load("lib/lead-source.ts")
const store = new Map()
globalThis.sessionStorage = {getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
globalThis.window = {location:{href:"https://www.posadzkizywiczne.com/blog/garaz?test=1"}}
globalThis.document = {referrer:"https://www.google.pl/"}
entry()
window.location.href = "https://www.posadzkizywiczne.com/zamow"
assert.deepEqual(entry(true),{path:"/blog/garaz",channel:"search"})
window.location.href += "?gclid=ad"
assert.equal(entry(true).channel,"paid")
window.location.href = "https://www.posadzkizywiczne.com/garaze"
document.referrer="https://maps.google.com/"
assert.deepEqual(entry(),{path:"/garaze",channel:"profile"})
console.log("P2: portfolio and landing attribution passed")
