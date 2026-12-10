import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import { queryOne } from "@/lib/db";
import { SITE_URL } from "@/lib/site-config";
import { catalogSystems, catalogMaterials } from "@/lib/floor-system-catalog";
import { publicationCategories, parsePublication, safeEqual, uuidPattern, maxPhotoBytes, validImage, publicPhotoId, signPhoto, digest } from "@/lib/crm-publication";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=60;
const reply=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"}});
export async function GET(request:Request) {
  const secret=process.env.CRM_PUBLICATION_SECRET;
  if(process.env.CRM_PUBLICATION_ENABLED!=="true"||!secret||secret.length<32)return reply({error:"Integracja wyłączona"},503);
  if(!safeEqual(request.headers.get("authorization")??"","Bearer "+secret))return reply({error:"Brak dostępu"},401);
  return reply({systems:catalogSystems.filter(s=>!s.isConcept).map(s=>({id:s.slug,label:s.title})),materials:catalogMaterials.map(m=>({id:m.id,label:m.name}))});
}
export async function POST(request:Request) {
  const secret=process.env.CRM_PUBLICATION_SECRET;
  const cloudName=process.env.CLOUDINARY_CLOUD_NAME;
  if(process.env.CRM_PUBLICATION_ENABLED!=="true"||!secret||secret.length<32||!cloudName)return reply({error:"Integracja wyłączona"},503);
  if(!safeEqual(request.headers.get("authorization")??"","Bearer "+secret))return reply({error:"Brak dostępu"},401);
  try{
    if(request.headers.get("content-type")==="application/octet-stream"){
      const jobId=(request.headers.get("x-job-id")??"").toLowerCase(),photoId=(request.headers.get("x-photo-id")??"").toLowerCase();
      const length=Number(request.headers.get("content-length")??0);
      if(!uuidPattern.test(jobId)||!uuidPattern.test(photoId)||length>maxPhotoBytes)return reply({error:"Nieprawidłowe zdjęcie"},400);
      const bytes=Buffer.from(await request.arrayBuffer());
      if(!validImage(bytes))return reply({error:"Dozwolone JPG, PNG i WebP do 3 MiB"},400);
      if(!process.env.CLOUDINARY_API_KEY||!process.env.CLOUDINARY_API_SECRET)return reply({error:"Cloudinary niedostępne"},503);
      cloudinary.config({cloud_name:cloudName,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET,secure:true});
      const publicId=publicPhotoId(jobId,photoId,bytes);
      // Explicitly selected, approved photos only. Incoming transformation strips EXIF/GPS before storage.
      const result=await new Promise<{secure_url:string;public_id:string}>((resolve,reject)=>{
        cloudinary.uploader.upload_stream({public_id:publicId,resource_type:"image",overwrite:false,unique_filename:false,format:"jpg",transformation:"c_limit,w_2000,h_2000,q_auto,fl_force_strip"},(error,result)=>{
          if(error||!result?.secure_url)return reject(new Error("Upload failed"));
          resolve(result);
        }).end(bytes);
      });
      if(result.public_id!==publicId)return reply({error:"Nieprawidłowy wynik przesłania"},502);
      return reply({photoId,url:result.secure_url,receipt:signPhoto(secret,jobId,photoId,result.secure_url)});
    }
    let p:ReturnType<typeof parsePublication>;
    try{p=parsePublication(await request.json(),secret,cloudName)}catch{return reply({error:"Nieprawidłowe dane publikacji lub zdjęcia"},400);}
    if(p.technology.systemSlugs.some(s=>!catalogSystems.some(x=>x.slug===s&&!x.isConcept))||p.technology.usedMaterialIds.some(s=>!catalogMaterials.some(x=>x.id===s)))return reply({error:"Nieznany identyfikator technologii"},400);
    const hash=digest(JSON.stringify(p));
    const category=publicationCategories[p.facts.category];
    const images={main:p.photos[0].url,gallery:p.photos.map(({url,alt})=>({url,alt}))};
    const content={intro:p.content.intro,execution:p.content.execution,result:p.content.result,...(p.facts.publicPrice?{pricing:"Cena tej realizacji: "+new Intl.NumberFormat("pl-PL").format(Number(p.facts.publicPrice))+" zł netto. Nie jest to aktualny cennik."}:{})};
    // Unique source ID: retry cannot create a duplicate or overwrite a different project.
    const row=await queryOne<{slug:string;crm_payload_hash:string}>(`INSERT INTO public.realizacje
      (slug,title,h1,description,short_description,location,surface_area,project_type,technology,color,duration,keywords,tags,features,benefits,meta_description,og_title,og_description,images,faq,content,technology_links,cloudinary_folder,crm_source_id,crm_payload_hash)
      VALUES($1,$2,$2,$3,$3,$4,$5,$6,$7,$8,$9,$10,$10,$11,$11,$3,$2,$3,$12::jsonb,'[]'::jsonb,$13::jsonb,$14::jsonb,$15,$16,$17)
      ON CONFLICT(crm_source_id) DO NOTHING RETURNING slug,crm_payload_hash`,
      [p.slug,p.content.title,p.content.description,p.facts.city,p.facts.area?p.facts.area.replace(".",",")+" m²":"",category.type,p.facts.technology,p.facts.color,p.facts.duration,[category.label,p.facts.city,"posadzki żywiczne"],[],JSON.stringify(images),JSON.stringify(content),JSON.stringify(p.technology),"realizacje/crm/"+digest(p.sourceId).slice(0,24),p.sourceId,hash]);
    const saved=row??await queryOne<{slug:string;crm_payload_hash:string}>("SELECT slug,crm_payload_hash FROM public.realizacje WHERE crm_source_id=$1",[p.sourceId]);
    if(!saved||saved.crm_payload_hash!==hash)return reply({error:"Istnieje inna opublikowana wersja zlecenia"},409);
    revalidateTag("published-realizacje");
    for(const path of ["/","/realizacje","/realizacje/"+saved.slug,"/galeria","/sitemap.xml","/garaze","/posadzki-zywiczne-na-balkony","/kuchnia-salon","/hale-magazyny","/parkingi","/posadzki-elektrostatyczne","/gastronomia","/pomieszczenia-czyste"])revalidatePath(path);
    for(const path of ["/posadzki-zywiczne/[city]","/kamienny-dywan/[city]","/blog/[slug]","/systemy/[slug]"])revalidatePath(path,"page");
    return reply({slug:saved.slug,url:SITE_URL+"/realizacje/"+saved.slug,alreadyPublished:!row});
  }catch{
    // Do not log request content, secrets or private metadata.
    return reply({error:"Nie udało się zakończyć publikacji. Ponów tę samą zatwierdzoną wersję."},502);
  }
}
