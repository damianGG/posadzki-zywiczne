// Run from the repository root with Node 22.18+ or 24.
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const root = process.cwd()
for (const brand of ["flowcrete", "sicon", "remmers", "sika"]) {
  const slug = "systemy-" + brand + "-do-garazy"
  const post = JSON.parse(fs.readFileSync("data/blog/" + slug + ".json", "utf8"))
  assert.equal(post.slug, slug)
  assert.equal(post.status, "published")
  assert.equal(post.seo.canonicalUrl, "https://www.posadzkizywiczne.com/blog/" + slug)
  assert.ok(!fs.existsSync("data/blog/" + slug.replace("garazy", "garaży") + ".json"))
}
let published = 0
for (const dir of ["data/blog", "content/posts"]) {
  if (!fs.existsSync(dir)) continue
  for (const file of fs.readdirSync(dir).filter(name => name.endsWith(".json"))) {
    const post = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))
    if (post.status !== "published") continue
    published++
    assert.doesNotMatch(post.content, /\/blog\/systemy-\w+-do-gara(?:ży|%C5%BCy)/i, file)
    if (/garaz/.test(file)) {
      const plain = post.content.replace(/<[^>]+>/g, "")
      assert.doesNotMatch(plain, /cokoły[^.\n]{0,40}zł\/(?:mb|metr)/i, file)
    }
  }
}
console.log("Published blog files:", published)

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "seo-blog-"))
const log = console.error
try {
  process.chdir(tmp)
  for (const dir of ["data/blog", "content/posts"]) fs.mkdirSync(dir, {recursive:true})
  const slugs = ["posadzka-epoksydowa-garaz-rzeszow-cennik","jaka-posadzka-zywiczna-do-garazu","ile-kosztuje-posadzka-zywiczna-w-garazu"]
  for (const slug of slugs) {
    const file = "data/blog/" + slug + ".json"
    fs.copyFileSync(path.join(root, file), file)
    const post = JSON.parse(fs.readFileSync(file, "utf8"))
    assert.equal(post.seo.canonicalUrl, "https://www.posadzkizywiczne.com/blog/" + slug)
    assert.match(post.content, /cokół jest w cenie/i)
    assert.match(post.content, /7 500 zł netto/)
    assert.doesNotMatch(post.content, /zł(?! netto)/)
  }
  fs.writeFileSync("data/blog/bad.json", "{")
  fs.writeFileSync("content/posts/draft.json", '{"status":"draft"}')
  fs.writeFileSync("content/posts/older.json", '{"status":"published","publishedAt":"2020-01-01"}')
  const { getAllBlogPosts } = await import("../lib/blog.ts")
  const errors = []
  console.error = (...args) => errors.push(args)
  const ids = getAllBlogPosts().map(p => p.id)
  assert.equal(errors.length, 1)
  assert.match(errors[0][1], /bad.json$/)
  assert.equal(ids.at(-1), "older")
  assert.deepEqual(ids.sort(), [...slugs, "older"].sort())
  console.log("OK: garage prices, canonicals, blog index isolation and draft filtering")
} finally {
  console.error = log
  process.chdir(root)
  fs.rmSync(tmp, {recursive:true, force:true})
}


const { projectsForGuide, guidesForProject, projectInCity } = await import("../lib/portfolio-guides.ts")
const scope = { city: "Kraków", categories: ["esd"] }
const project = (slug,location="Krakow, ul. Testowa",category="esd") =>
  ({slug,location,category,images:{main:"photo"}})
const before = [project("a"),project("b"),project("c")]
const after = [project("near","okolice Krakowa"),project("wrong","Kraków","przemysl"),
  {...project("hidden"),images:{main:""}},project("new"),...before]
assert.deepEqual(projectsForGuide(scope,before).map(p=>p.slug),["a","b","c"])
assert.deepEqual(projectsForGuide(scope,after).map(p=>p.slug),["new","a","b"])
assert.deepEqual(projectsForGuide(scope,[project("other","Krakówka")]),[])
assert.deepEqual(guidesForProject(project("new"),[
  {id:"general",portfolio:{categories:["esd"]}},
  {id:"other",portfolio:{...scope,city:"Sanok"}},
  {id:"local",portfolio:scope}
]).map(g=>g.id),["local","general"])
console.log("Portfolio: newest first, exact city, category, images and reverse links OK")

const legacyGarage = project("krakow-posadzka-zywiczna-w-garazu-pod-krakowem-trwalosc-i-estetyka-garaz", "Kraków", "garaze")
assert.deepEqual(projectsForGuide({city:"Kraków",categories:["garaze"]},[legacyGarage]),[])
assert.deepEqual(projectsForGuide({city:"Izdebnik",categories:["garaze"]},[legacyGarage]),[legacyGarage])
const blogFile = slug => JSON.parse(fs.readFileSync("data/blog/" + slug + ".json", "utf8"))
const hub = blogFile("posadzki-zywiczne-krakow")
const region = hub.content.split('id="poradniki-malopolska"')[1]
const articles = [...region.matchAll(/href="\/blog\/([^"]+)"/g)].map(match=>blogFile(match[1]))
assert.equal(new Set(articles.map(a=>a.id)).size,40)
assert.equal(articles.filter(a=>a.portfolio.categories.includes("esd")).length,8)
for (const article of articles) {
  assert.equal(article.status,"published")
  assert.equal(article.seo.canonicalUrl,"https://www.posadzkizywiczne.com/blog/"+article.id)
  assert.ok(article.portfolio.city && article.image.url && article.image.alt)
  const publishedProject = project("new",article.portfolio.city,article.portfolio.categories[0])
  assert.equal(projectsForGuide(article.portfolio,[publishedProject])[0].slug,"new")
  assert.equal(guidesForProject(publishedProject,[article])[0].id,article.id)
}

assert.ok(projectInCity(project("crm", "Rzeszów, ul. Testowa", "esd"), "Rzeszów"))
assert.ok(!projectInCity(project("crm", "Kraków okolice", "esd"), "Kraków"))
assert.ok(projectInCity(legacyGarage, "Izdebnik"))
assert.ok(!projectInCity(legacyGarage, "Kraków"))

const {findLook, findPlace} = await import("../lib/visual-offers.ts")
assert.equal(findLook(findPlace("firma"), "esd")?.id, "esd")
for (const city of ["katowice", "tarnow"]) {
  const post = blogFile("posadzki-zywiczne-" + city)
  assert.ok(post.seo.metaTitle.includes("Posadzki żywiczne"))
  assert.ok(post.seo.metaDescription.includes("wycen"))
}
