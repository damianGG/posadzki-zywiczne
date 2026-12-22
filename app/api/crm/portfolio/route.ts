import { projectService } from "@/lib/project-service";
import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { getPool } from "@/lib/db";
import { getProjectTypeFromCategory } from "@/lib/realizacje-category-mapping";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const MAX = 65536;
const categories = new Set(["garaze","balkony-tarasy","domy-mieszkania","kuchnie","schody","pomieszczenia-czyste","przemysl","esd","parkingi"]);
const sectionKeys = ["intro","execution","advantages","disadvantages","durability","pricing","localService"];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function obj(v: unknown): Record<string, unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v)) throw Error("object");
  return v as Record<string,unknown>;
}
function str(v: unknown, min: number, max: number): string {
  if (typeof v !== "string" || v.trim().length < min || v.length > max) throw Error("string");
  return v.trim();
}
function arr(v: unknown, max: number): unknown[] {
  if (!Array.isArray(v) || v.length > max) throw Error("array");
  return v;
}
function photo(v: unknown) {
  const p = obj(v);
  const url = str(p.url, 10, 2000);
  const u = new URL(url);
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloud || u.origin !== "https://res.cloudinary.com" || u.username || u.password || u.search || u.hash ||
      !u.pathname.startsWith("/"+cloud+"/image/upload/") || !/\.(jpe?g|png|webp)$/i.test(u.pathname)) throw Error("photo");
  return {url, alt:str(p.alt, 3, 220)};
}
function parse(raw: string) {
  const p = obj(JSON.parse(raw)), facts = obj(p.facts), d = obj(p.draft), content = obj(d.content);
  const jobId = str(p.jobId,36,36);
  const category = str(facts.category,1,50);
  if (!uuid.test(jobId) || !categories.has(category)) throw Error("id/category");
  const location = str(facts.city,2,120);
  const images = arr(p.photos,20).map(photo);
  if (!images.length || new Set(images.map(i=>i.url)).size !== images.length) throw Error("images");
  const title = str(d.title,5,65);
  return { jobId, category, location, title, h1:str(d.h1,5,120), description:str(d.description,30,2000),
    meta:str(d.metaDescription,20,160), area:str(facts.area,0,80), technology:str(facts.technology,0,200),
    duration:str(facts.duration,0,100), content:Object.fromEntries(sectionKeys.map(k=>[k,str(content[k],0,3000)])),
    tags:arr(d.tags,12).map(v=>str(v,1,80)), features:arr(d.features,10).map(v=>str(v,1,200)),
    faq:arr(d.faq,4).map(v=>{const f=obj(v);return {question:str(f.question,3,220),answer:str(f.answer,3,1000)}}),
    images:{main:images[0].url, mainAlt:images[0].alt, gallery:images.slice(1)}
  };
}
async function boundedBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw Error("body");
  const chunks: Uint8Array[] = []; let size=0;
  try {
    while (true) {
      const {done,value}=await reader.read();
      if(done) break;
      size+=value.byteLength;
      if(size>MAX) {await reader.cancel(); throw Error("size");}
      chunks.push(value);
    }
  } finally {reader.releaseLock();}
  return Buffer.concat(chunks).toString("utf8");
}
export async function POST(request: Request) {
  const secret=process.env.CRM_PORTFOLIO_SECRET;
  const time=request.headers.get("x-portfolio-time")||"";
  const sig=request.headers.get("x-portfolio-signature")||"";
  if(!secret || secret.length<32 || !/^\d{13}$/.test(time) || Math.abs(Date.now()-Number(time))>300000 || !/^[a-f0-9]{64}$/.test(sig)) return new Response(null,{status:401});
  if(Number(request.headers.get("content-length"))>MAX) return new Response(null,{status:413});
  let raw:string;
  try {raw=await boundedBody(request);} catch {return new Response(null,{status:413});}
  const expected=createHmac("sha256",secret).update(time+"."+raw).digest();
  if(!timingSafeEqual(expected,Buffer.from(sig,"hex"))) return new Response(null,{status:401});
  let p:ReturnType<typeof parse>;
  try {p=parse(raw);} catch {return new Response(null,{status:422});}
  const hash=createHash("sha256").update(raw).digest("hex");
  const city=p.location.toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"polska";
  const slug="crm-"+city+"-"+p.category+"-"+p.jobId.toLowerCase();
  try {
    const db=await getPool().connect();
    try {
      await db.query("BEGIN");
      await db.query("SELECT pg_advisory_xact_lock(hashtext($1))",[p.jobId.toLowerCase()]);
      const old=(await db.query("SELECT slug,payload_hash FROM public.crm_portfolio_publications WHERE job_id=$1",[p.jobId])).rows[0];
      if(old) {
        if(old.payload_hash!==hash) {await db.query("ROLLBACK");return new Response(null,{status:409});}
        await db.query("COMMIT");
        return Response.json({slug:old.slug});
      }
      // Only accept reachable image assets from the configured Cloudinary account.
      // No redirects: do not make network requests to destinations outside that account.
      const checks = await Promise.all([p.images.main,...p.images.gallery.map(image=>image.url)].map(async url=>{
        try {
          const image=await fetch(url,{method:"HEAD",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(6000)});
          return image.ok && /^image\/(jpeg|png|webp)(?:;|$)/i.test(image.headers.get("content-type")||"");
        } catch {return false;}
      }));
      if(checks.some(ok=>!ok)) {await db.query("ROLLBACK");return new Response(null,{status:422});}
      await db.query(`INSERT INTO public.realizacje
        (slug,title,h1,description,short_description,location,surface_area,project_type,technology,duration,
        tags,features,meta_description,og_title,og_description,images,faq,content)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$2,$13,$14::jsonb,$15::jsonb,$16::jsonb)`,
        [slug,p.title,p.h1,p.description,p.meta,p.location,p.area,getProjectTypeFromCategory(p.category),p.technology,p.duration,
        p.tags,p.features,p.meta,JSON.stringify(p.images),JSON.stringify(p.faq),JSON.stringify(p.content)]);
      await db.query("INSERT INTO public.crm_portfolio_publications(job_id,slug,payload_hash) VALUES($1,$2,$3)",[p.jobId,slug,hash]);
      await db.query("COMMIT");
    } catch (e) {await db.query("ROLLBACK");throw e;} finally {db.release();}
  } catch {return new Response(null,{status:503});}
  try { revalidatePath("/blog/[slug]", "page") } catch (error) { console.error("Blog revalidation failed", error) }
  // The committed record is authoritative even if cache invalidation fails.
  try {
    const service = projectService(p.category)
    if (service) revalidatePath(service.href)
  } catch {}
  try {revalidatePath("/");revalidatePath("/realizacje");revalidatePath("/realizacje/"+slug);revalidatePath("/posadzki-zywiczne/[city]","page");revalidatePath("/sitemap.xml");} catch {}
  return Response.json({slug},{status:201});
}
