import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createTsLoader } from "./test-ts-loader.mjs";

const secret = "regression-test-key-not-a-production-secret";
process.env.CRM_PORTFOLIO_SECRET = secret;
process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = "portfolio-test";
const stored = new Map(), writes = [], revalidations = [];
let imageAvailable = true, headCalls = 0, pending = null;
const previousFetch = globalThis.fetch;
globalThis.fetch = async (url, opts) => {
  assert.match(url, /^https:\/\/res\.cloudinary\.com\/portfolio-test\/image\/upload\//);
  assert.equal(opts.method, "HEAD");
  assert.equal(opts.redirect, "error");
  headCalls++;
  return new Response(null, {status: imageAvailable ? 200 : 404, headers:{"content-type":"image/jpeg"}});
};
const db = {
  async query(sql, params = []) {
    if (sql === "BEGIN") { pending = null; return {rows:[]}; }
    if (sql === "ROLLBACK") { pending = null; return {rows:[]}; }
    if (sql === "COMMIT") { if (pending) stored.set(pending[0], {slug:pending[1],payload_hash:pending[2]}); pending=null; return {rows:[]}; }
    if (sql.startsWith("SELECT pg_advisory")) return {rows:[]};
    if (sql.startsWith("SELECT slug,payload_hash")) return {rows:stored.has(params[0])?[stored.get(params[0])]:[]};
    if (sql.startsWith("INSERT INTO public.realizacje")) { writes.push(params); return {rows:[]}; }
    if (sql.startsWith("INSERT INTO public.crm_portfolio_publications")) {pending=params;return {rows:[]};}
    throw Error("Unexpected SQL: "+sql);
  },
  release() {}
};
const load = createTsLoader({
  "next/cache":{revalidateTag:tag=>revalidations.push([tag]),revalidatePath:(...args)=>revalidations.push(args)},
  "@/lib/db":{getPool:()=>({connect:async()=>db})}
});
const {POST} = load("app/api/crm/portfolio/route.ts");
const payload = {
  jobId:"12345678-1234-4234-8234-123456789abc",
  facts:{city:"Rzeszów",category:"esd",area:"100",technology:"System testowy",duration:""},
  draft:{title:"Testowy opis posadzki ESD",h1:"Testowy opis posadzki ESD",description:"To są wyłącznie dane testowe do regresji.",metaDescription:"Opis testowy realizacji do testu.",
    content:{intro:"",execution:"",advantages:"",disadvantages:"",durability:"",pricing:"",localService:""},tags:[],features:[],faq:[]},
  photos:[{url:"https://res.cloudinary.com/portfolio-test/image/upload/test.jpg",alt:"Testowe zdjęcie posadzki"}]
};
function req(data, {time=Date.now().toString(),key=secret}={}) {
  const raw=JSON.stringify(data);
  const sig=createHmac("sha256",key).update(time+"."+raw).digest("hex");
  return new Request("https://example.test/api/crm/portfolio",{method:"POST",headers:{"x-portfolio-time":time,"x-portfolio-signature":sig},body:raw});
}
try {
  assert.equal((await POST(req(payload,{key:"wrong"}))).status,401);
  assert.equal((await POST(req(payload,{time:String(Date.now()-600000)}))).status,401);
  assert.equal((await POST(req({...payload,photos:[]}))).status,422);
  assert.equal((await POST(req({...payload,photos:[{url:"https://example.test/a.jpg",alt:"Test"}]}))).status,422);
  assert.equal(writes.length,0);
  imageAvailable=false;
  assert.equal((await POST(req(payload))).status,422);
  assert.equal(writes.length,0);
  imageAvailable=true;
  const first=await POST(req(payload));
  assert.equal(first.status,201);
  const published=await first.json();
  assert.match(published.slug,/^crm-rzeszow-esd-/);
  assert.equal(writes.length,1);
  assert.equal(writes[0][7],"esd");
  assert.equal(JSON.parse(writes[0][13]).mainAlt,payload.photos[0].alt);
  assert.ok(revalidations.some(([p])=>p==="/sitemap.xml"));
  assert.ok(revalidations.some(([p])=>p==="public-portfolio"));
  assert.ok(revalidations.some(([p])=>p==="/galeria"));
  const count=headCalls;
  const retry=await POST(req(payload));
  assert.ok(revalidations.some(([p])=>p==="/posadzki-elektrostatyczne"));
assert.ok(revalidations.some(([p])=>p==="/posadzki-zywiczne/[city]"));
assert.ok(revalidations.some(([path,type]) => path === "/blog/[slug]" && type === "page"));
  assert.equal(retry.status,200);
  assert.deepEqual(await retry.json(),published);
  assert.equal(headCalls,count);
  assert.equal(writes.length,1);
  assert.equal((await POST(req({...payload,draft:{...payload.draft,title:"Zmieniony tytuł testowy"}}))).status,409);
  assert.equal(writes.length,1);
  console.log("CRM portfolio regression: HMAC, validation, image checks, publish, retry and conflict passed.");
} finally {
  globalThis.fetch=previousFetch;
  delete process.env.CRM_PORTFOLIO_SECRET;
  delete process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
}
