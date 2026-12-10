// Edge-compatible session signature; the browser never receives the secret.
const cookieName="floor_admin_session";
export { cookieName };
function hex(bytes:ArrayBuffer){return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");}
async function signature(payload:string,secret:string){
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return hex(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(payload)));
}
export async function createAdminSession(secret:string,now=Date.now()){
  const payload="v1."+Math.floor(now/1000+8*3600)+"."+crypto.randomUUID();
  return payload+"."+await signature(payload,secret);
}
export async function verifyAdminSession(token:string|undefined,secret:string|undefined,now=Date.now()){
  if(!secret||secret.length<32||!token)return false;
  const [version,expires,nonce,sig,...extra]=token.split(".");
  if(version!=="v1"||!/^\d{10}$/.test(expires??"")||!nonce||!/^[0-9a-f-]{36}$/.test(nonce)||!sig||! /^[0-9a-f]{64}$/.test(sig)||extra.length||Number(expires)<=Math.floor(now/1000)||Number(expires)>Math.floor(now/1000)+8*3600+5)return false;
  const expected=await signature([version,expires,nonce].join("."),secret);
  let diff=0;for(let i=0;i<64;i++)diff|=sig.charCodeAt(i)^expected.charCodeAt(i);
  return diff===0;
}
// Protect the realization workflow, not unrelated legacy integrations.
export function isProtectedRealizationAdminPath(path:string){
  const name=path.replace(/^\/api\/admin\//,"").split("/")[0];
  return path.startsWith("/api/admin/")&&(/realizacj/.test(name)||name==="generate-content");
}
