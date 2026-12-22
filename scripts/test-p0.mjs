import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { createRequire } from "node:module";
import { createTsLoader } from "./test-ts-loader.mjs";

globalThis.AsyncLocalStorage = AsyncLocalStorage;
const require = createRequire(import.meta.url);
const { unstable_cache } = require("next/cache");
const { workAsyncStorage } = require("next/dist/server/app-render/work-async-storage.external");

// Exercise the real Next cache around the production sitemap, with database I/O
// injected. In particular, a failed refresh must not replace the good snapshot.
let databaseResult = { success: false, error: "database offline" };
let databaseCalls = 0;
const previousUrl = process.env.NEON_DATABASE_URL;
process.env.NEON_DATABASE_URL = "mock";
const local = [{ slug: "local-a", date: "2026-11-01" }, { slug: "local-b", date: "2026-11-02" }];
const loadSitemap = createTsLoader({
  "next/cache": { unstable_cache },
  "react": { cache: fn => fn },
  "./neon-realizacje": { listPublishedRealizacje: async () => {
    databaseCalls++;
    if (!databaseResult.success) throw Error(databaseResult.error);
    return databaseResult.data;
  } },
  "./chatgpt-realizacje": { chatgptRealizacje: local },
  "./realizacje-helpers": {},
  "@/lib/blog": { getAllBlogPosts: () => [] },
  "@/lib/local-service-pages": { localServicePages: {} },
  "@/lib/site-config": { SITE_URL: "https://www.posadzkizywiczne.com" },
  "@/lib/floor-system-catalog": { catalogSystems: [] },
  "@/lib/stone-cities": { stoneCities: [] },
});
const { default: sitemap } = loadSitemap("app/sitemap.ts");
const { getAllRealizacje, getRealizacjaBySlug } = loadSitemap("lib/realizacje.ts");
const entries = new Map();
let stale = false, writes = 0;
const incrementalCache = {
  generateCacheKey: async key => key,
  get: async key => entries.has(key) ? { value: entries.get(key), isStale: stale } : null,
  set: async (key, value) => { entries.set(key, value); writes++; },
};
async function request(render = sitemap) {
  const store = { incrementalCache, route: "/sitemap.xml/route", forceDynamic: true };
  return workAsyncStorage.run(store, async () => {
    const result = await render();
    await Promise.all(Object.values(store.pendingRevalidates || {}));
    return result;
  });
}
const projects = result => result.filter(x => x.url.includes("/realizacje/"));
const originalError = console.error;
const expectedErrors = [];
console.error = (...args) => expectedErrors.push(args);
try {
  await assert.rejects(request, /database offline/);
  await assert.rejects(request(() => getRealizacjaBySlug("cms-1")), /database offline/);
  assert.equal(writes, 0, "cold outage must not cache a partial sitemap");
  const rows = Array.from({ length: 32 }, (_, i) => ({
    publication_status: "published", slug: i === 0 ? "local-a" : `cms-${i}`, title: "CMS", created_at: "2026-12-01", images: {},
  }));
  databaseResult = { success: true, data: [...rows, { ...rows[1], slug: "hidden", publication_status: "draft" }] };
  const good = projects(await request());
  assert.equal(good.length, 33);
  assert.equal(new Set(good.map(x => x.url)).size, 33, "deduplicate local/CMS slugs");
  assert.equal(new Date(good.find(x => x.url.endsWith("/local-a")).lastModified).toISOString(), "2026-12-01T00:00:00.000Z");
  const callsAfterSuccess = databaseCalls;
  assert.equal(projects(await request()).length, 33);
  assert.equal(databaseCalls, callsAfterSuccess, "reuse successful list even on dynamic route");
  const writesAfterSuccess = writes;
  stale = true;
  databaseResult = { success: false, error: "database offline again" };
  assert.equal(projects(await request()).length, 33, "failed refresh serves last complete list");
  assert.equal((await request(() => getRealizacjaBySlug("cms-1"))).slug, "cms-1");
  assert.equal((await request(() => getAllRealizacje())).length, 33);
  assert.equal(await request(() => getRealizacjaBySlug("hidden")), null);
  assert.equal(writes, writesAfterSuccess, "never save a failed refresh");
  databaseResult = { success: true, data: [...rows, { ...rows[1], slug: "new-project" }] };
  await request(); // stale-while-revalidate
  stale = false;
  assert.equal(projects(await request()).length, 34, "new project appears after refresh without rebuild");
  databaseResult = { success: true, data: [] };
  entries.clear();
  assert.equal((await request(() => getAllRealizacje())).length, 2, "a successful empty CMS is distinct from an outage");
} finally {
  if (previousUrl === undefined) delete process.env.NEON_DATABASE_URL;
  else process.env.NEON_DATABASE_URL = previousUrl;
  console.error = originalError;
}
// Shared between 100 page renders, including metadata and project details.
const baseline = databaseCalls;
for (let i=0; i<100; i++) await request(() => getRealizacjaBySlug("local-a"));
assert.equal(databaseCalls, baseline);
const snapshot = require("../data/portfolio-public.json");
assert.equal(new Set(snapshot.map(p=>p.slug)).size, 31);
assert.ok(snapshot.every(p=>p.title && p.date && p.location && p.description));
assert.ok(snapshot.every(p=>!p.images.main || p.images.main.startsWith("https://res.cloudinary.com/")));


// The web server component, REST and MCP all read this same catalog. A legacy
// zero-priced cokol becomes explicit inclusion, without changing unrelated fees.
let servicesAvailable = true;
const ok = data => async () => ({ success: true, data });
const services = [
  { service_id: "cokol", name: "Cokół", price_per_mb: 0, is_mandatory: true, is_default: true, is_included_in_floor_price: false },
  { service_id: "dylatacje", name: "Dylatacje", price_per_mb: 15 },
  { service_id: "inne-zero", name: "Inna usługa", price_fixed: 0, is_included_in_floor_price: false },
];
const loadCalculator = createTsLoader({
  "server-only": {},
  "next/cache": { unstable_cache: fn => fn },
  "@/lib/neon-calculator": {
    getAllSurfaceTypes: ok([{ type_id: "akrylowa", name: "Akrylowa", price_per_m2: 200, price_ranges: [
      { min_m2: 1, max_m2: 34, price_per_m2: 6500, is_flat_rate: true },
      { min_m2: 35, max_m2: 80, price_per_m2: 200 },
    ] }]),
    getAllColors: ok([{ color_id: "ral7035", name: "RAL 7035", additional_price: 0 }]),
    getAllServices: async () => servicesAvailable ? { success: true, data: services } : { success: false },
    getAllRoomTypes: ok([{ room_id: "garaz-piwnica", name: "Garaż" }]),
    getAllConcreteStates: ok([{ state_id: "nowa-wylewka", name: "Nowa wylewka", additional_price: 0 }]),
    getAllStepConfigs: ok([]),
  },
});
const api = loadCalculator("lib/public-calculator.ts");
const options = await api.getPublicCalculatorOptions();
assert.equal(options.price_basis, "net");
assert.equal(options.vat_included, false);
assert.equal(options.vat_rate, null);
assert.equal(options.services.find(x => x.id === "cokol").is_included_in_floor_price, true);
assert.equal(options.services.find(x => x.id === "inne-zero").is_included_in_floor_price, false);
assert.match(options.warranty_note, /systemów balkonowych/);
assert.equal((await api.getCalculatorCatalog()).services[0].is_included_in_floor_price, true);
assert.equal(services[0].is_included_in_floor_price, false, "do not mutate database objects");
const input = { area_m2: 45, room_id: "garaz-piwnica", surface_id: "akrylowa", color_id: "ral7035", concrete_state_id: "nowa-wylewka", service_ids: [] };
const full = await api.createPublicEstimate(input);
assert.equal(full.total_pln, 9000);
assert.equal(full.price_basis, "net");
assert.equal(full.total_gross_pln, null);
assert.equal(full.complete, true, "included cokol must not require a perimeter");
assert.deepEqual(full.service_ids, ["cokol"]);
assert.equal(full.items.find(x => x.id === "cokol").included_in_floor_price, true);
assert.equal(full.items.find(x => x.id === "cokol").amount_pln, 0);
assert.equal((await api.createPublicEstimate({ ...input, area_m2: 30 })).total_pln, 6500);
const partial = await api.createPublicEstimate({ ...input, service_ids: ["dylatacje"] });
assert.equal(partial.complete, false);
assert.equal(partial.total_pln, null);
assert.equal(partial.known_subtotal_pln, 9000);
assert.equal((await api.createPublicEstimate({ ...input, service_ids: ["dylatacje"], perimeter_m: 28 })).total_pln, 9420);
servicesAvailable = false;
await assert.rejects(api.getCalculatorCatalog, /niedostępny/);
await assert.rejects(api.getPublicCalculatorOptions, /niedostępny/);
console.log("P0 regression tests passed: sitemap outages/refresh and shared net pricing/included cokol.");
