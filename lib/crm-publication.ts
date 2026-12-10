import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const publicationCategories = {
  garaz: { type:"posadzka-w-garażu", category:"garaze", path:"/garaze", label:"Garaż" },
  balkon: { type:"posadzka-na-balkonie", category:"balkony-tarasy", path:"/posadzki-zywiczne-na-balkony", label:"Balkon" },
  taras: { type:"posadzka-na-tarasie", category:"balkony-tarasy", path:"/posadzki-zywiczne-na-balkony", label:"Taras" },
  schody: { type:"posadzka-na-schodach", category:"schody", path:"/realizacje?kategoria=schody", label:"Schody" },
  dom: { type:"posadzka-w-domu", category:"domy-mieszkania", path:"/kuchnia-salon", label:"Dom / mieszkanie" },
  hala: { type:"posadzka-w-hali", category:"hale-magazyny", path:"/hale-magazyny", label:"Hala / magazyn" },
  parking: { type:"posadzka-na-parkingu", category:"parkingi", path:"/parkingi", label:"Parking" },
  esd: { type:"posadzka-esd", category:"esd", path:"/posadzki-elektrostatyczne", label:"Posadzka ESD" },
  lokal: { type:"posadzka-w-lokalu", category:"lokale-uslugowe", path:"/zamow", label:"Lokal usługowy" },
  gastronomia: { type:"posadzka-w-gastronomii", category:"gastronomia", path:"/gastronomia", label:"Gastronomia" },
  inne: { type:"posadzka-inna", category:"inne", path:"/zamow", label:"Inna realizacja" },
} as const;
export type PublicationCategory = keyof typeof publicationCategories;
export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const maxPhotoBytes=3*1024*1024;
export const digest = (value:string|Buffer) => createHash("sha256").update(value).digest("hex");
export function safeEqual(a:string,b:string) {
  const x=Buffer.from(a),y=Buffer.from(b);
  return x.length===y.length && timingSafeEqual(x,y);
}
export function normalizeSlug(s:string) {
  return s.toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
export function publicationSlug(sourceId:string,city:string,category:PublicationCategory) {
  return "posadzka-"+category+"-"+(normalizeSlug(city).slice(0,45).replace(/-$/,"")||"realizacja")+"-"+digest(sourceId).slice(0,16);
}
export function publicPhotoId(jobId:string,photoId:string,bytes:Buffer,preview=false) {
  return (preview?"realizacje/crm-preview/":"realizacje/crm/")+digest(jobId).slice(0,24)+"/"+digest(photoId+":"+digest(bytes)).slice(0,32);
}
export function validImage(bytes:Buffer) {
  return bytes.length>=12&&bytes.length<=maxPhotoBytes&&(
    (bytes[0]===255&&bytes[1]===216&&bytes[2]===255)||
    bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||
    (bytes.subarray(0,4).toString()==="RIFF"&&bytes.subarray(8,12).toString()==="WEBP"));
}
export function signPhoto(secret:string,jobId:string,photoId:string,url:string) {
  return createHmac("sha256",secret).update(JSON.stringify([jobId,photoId,url])).digest("hex");
}
function object(v:unknown):Record<string,unknown> {
  if(!v||typeof v!=="object"||Array.isArray(v))throw new Error("Nieprawidłowe dane");
  return v as Record<string,unknown>;
}
function str(v:unknown,max:number,required=false) {
  if(typeof v!=="string"||v.length>max|| (required&&!v.trim()))throw new Error("Nieprawidłowe pole tekstowe");
  return v.trim();
}
function decimal(v:unknown,max:number) {
  const s=str(v,40);
  if(!s)return "";
  if(!/^\d+(?:[.,]\d{1,2})?$/.test(s)||Number(s.replace(",","."))<=0||Number(s.replace(",","."))>max)throw new Error("Nieprawidłowa liczba");
  return s.replace(",",".");
}
function id(v:unknown){const s=str(v,36,true).toLowerCase();if(!uuidPattern.test(s))throw new Error("Nieprawidłowy identyfikator");return s;}
function stringList(v:unknown){if(!Array.isArray(v)||v.length>30)throw new Error("Nieprawidłowa lista");return [...new Set(v.map(x=>str(x,120,true)))];}
export function parsePublication(raw:unknown,secret:string,cloudName:string,preview=false) {
  const r=object(raw),sourceId=id(r.sourceId),f=object(r.facts),c=object(r.content);
  const category=str(f.category,40,true) as PublicationCategory;
  if(!Object.prototype.hasOwnProperty.call(publicationCategories,category))throw new Error("Nieznana kategoria");
  const city=str(f.city,100,true);
  const facts={city,category,area:decimal(f.area,10000000),technology:str(f.technology,200),color:str(f.color,100),duration:str(f.duration,80),publicPrice:decimal(f.publicPrice,100000000)};
  const content={title:str(c.title,100,true),description:str(c.description,400,true),intro:str(c.intro,2000,true),execution:str(c.execution,4000,true),result:str(c.result,1600)};
  if(!Array.isArray(r.photos)||r.photos.length<1||r.photos.length>12)throw new Error("Wymagane 1–12 zdjęć");
  const photoIds=new Set<string>(),photoUrls=new Set<string>();
  const photos=r.photos.map(rawPhoto=>{
    const p=object(rawPhoto),photoId=id(p.photoId),url=str(p.url,500,true),receipt=str(p.receipt,64,true);
    const parsed=new URL(url);
    const prefix="/"+cloudName+"/image/upload/";
    const folder=(preview?"realizacje/crm-preview/":"realizacje/crm/")+digest(sourceId).slice(0,24)+"/";
    if(parsed.protocol!=="https:"||parsed.hostname!=="res.cloudinary.com"||parsed.username||parsed.password||parsed.port||parsed.search||parsed.hash||!parsed.pathname.startsWith(prefix)||!parsed.pathname.includes("/"+folder)||!safeEqual(receipt,signPhoto(secret,sourceId,photoId,url))||photoIds.has(photoId)||photoUrls.has(url))throw new Error("Nieprawidłowe potwierdzenie zdjęcia");
    photoIds.add(photoId);photoUrls.add(url);
    return {photoId,url,alt:str(p.alt,180)||content.title+" – zdjęcie "+(photoIds.size)};
  });
  const technology={systemSlugs:stringList(r.systemSlugs??[]),usedMaterialIds:stringList(r.usedMaterialIds??[])};
  return {sourceId,facts,content,photos,technology,slug:publicationSlug(sourceId,city,category)};
}
