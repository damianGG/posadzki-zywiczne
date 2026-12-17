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
