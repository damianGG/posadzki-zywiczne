import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createTsLoader } from "./test-ts-loader.mjs";

const load = createTsLoader({ fs: { default: fs }, path: { default: path } });
const { canonicalBlogId, blogFileIds, legacyBlogFileIds, blogRedirect, legacyBlogRedirects, repairBlogLinks } = load("lib/blog-urls.ts");
const { getAllBlogPosts, getBlogPostBySlug } = load("lib/blog.ts");
const posts = getAllBlogPosts();
assert.ok(posts.length > 100, "blog catalog must not silently disappear");
assert.equal(new Set(posts.map(p => p.id)).size, posts.length, "unique canonical article IDs");
for (const [id, legacy] of Object.entries(legacyBlogFileIds)) {
  assert.equal(canonicalBlogId(legacy), id);
  assert.deepEqual(blogFileIds(id), [id, legacy]);
  assert.equal(getBlogPostBySlug(id)?.id, id, "ASCII canonical resolves existing content");
  assert.equal(getBlogPostBySlug(legacy)?.id, id);
  assert.equal(getBlogPostBySlug(encodeURIComponent(legacy))?.id, id);
  assert.equal(blogRedirect("/blog/" + legacy), "/blog/" + id);
  assert.ok(posts.some(p => p.id === id));
  assert.ok(!posts.some(p => p.id === legacy));
}
for (const [source, destination] of Object.entries(legacyBlogRedirects)) {
  assert.notEqual(source, destination);
  assert.equal(blogRedirect(destination), undefined, "no redirect chains");
  assert.ok(getBlogPostBySlug(destination.slice("/blog/".length)), "redirect destination exists");
}
assert.equal(blogRedirect("/blog/not-a-real-page"), undefined);
assert.equal(blogRedirect("/blog/related-topic"), undefined);
assert.equal(getBlogPostBySlug("../blog"), null);
assert.equal(getBlogPostBySlug("%2e%2e%2fblog"), null);

const broken = [
  "related-topic", "posadzki-zywiczne-krosno", "zywica-epoksydowa-vs-poliuretanowa",
  "jak-dobrac-zywice-do-garazu", "jak-czyscic-posadzke-zywiczna-w-garazu",
  "jak-przygotowac-podloze-pod-posadzke-zywiczna", "posadzki-epoksydowe",
  "posadzki-poliuretanowe", "przygotowanie-podloza", "posadzka-zywiczna-w-garazu-kompletny-poradnik",
  "czy-posadzka-zywiczna-pochlania-olej", "posadzka-zywiczna-a-wysoka-temperatura-i-chemikalia",
  "posadzki-zywiczne-w-kuchni", "czy-posadzka-zywiczna-wytrzyma-ruch-samochodu"
];
for (const post of posts) {
  assert.equal(getBlogPostBySlug(post.id)?.id, post.id, "published ID must resolve: " + post.id);
  for (const match of post.content.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)) {
    const url = new URL(match[2], "https://www.posadzkizywiczne.com");
    if (url.hostname === "www.posadzkizywiczne.com" || url.hostname === "posadzkizywiczne.com") {
      const slug = decodeURIComponent(url.pathname).replace(/^\/blog\//, "");
      assert.ok(!broken.includes(slug), "known broken href remains: " + post.id + " " + match[2]);
    }
  }
}
assert.equal(repairBlogLinks('<a href="/blog/related-topic">Czytaj</a>'), "Czytaj");
assert.equal(repairBlogLinks("<a href='/blog/jak-dobrac-zywice-do-garazu'>Porada</a>"), "<a href='/blog/jak-wybrac-zywice-do-garazu'>Porada</a>");
const external = '<a href="https://example.com/blog/related-topic">External</a>';
assert.equal(repairBlogLinks(external), external);
console.log("P2 indexing regression tests passed: canonical aliases, published articles and known broken links.");
