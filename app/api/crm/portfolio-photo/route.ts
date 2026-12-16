import {createHash,createHmac,timingSafeEqual} from 'node:crypto';
import {v2 as cloudinary} from 'cloudinary';

export const runtime='nodejs';
export const dynamic='force-dynamic';
export const maxDuration=60;
const MAX=3_500_000;
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

// Browser Canvas exports a fresh JPEG without EXIF. Reject metadata segments
// that could carry GPS or personal information, as an extra server-side guard.
function safeJpeg(bytes:Buffer):boolean {
  if(bytes.length<4||bytes[0]!==255||bytes[1]!==216||bytes[bytes.length-2]!==255||bytes[bytes.length-1]!==217)return false;
  let p=2;
  while(p<bytes.length-2){
    if(bytes[p++]!==255)return false;
    while(bytes[p]===255)p++;
    const marker=bytes[p++];
    if(marker===0xda)return p+2<=bytes.length;
    if(marker===0xe1||marker===0xed||marker===0xfe||marker===0xd9||marker===0x00)return false;
    if(p+2>bytes.length)return false;
    const length=bytes.readUInt16BE(p);
    if(length<2||p+length>bytes.length)return false;
    p+=length;
  }
  return false;
}
async function boundedBody(request:Request){
  const reader=request.body?.getReader();
  if(!reader)throw Error('body');
  const chunks:Uint8Array[]=[];let size=0;
  try {
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      size+=value.byteLength;
      if(size>MAX){await reader.cancel();throw Error('size');}
      chunks.push(value);
    }
  } finally {reader.releaseLock();}
  return Buffer.concat(chunks);
}
export async function POST(request:Request){
  const secret=process.env.CRM_PORTFOLIO_SECRET;
  const time=request.headers.get('x-portfolio-time')||'';
  const job=request.headers.get('x-portfolio-job')||'';
  const sig=request.headers.get('x-portfolio-signature')||'';
  if(!secret||secret.length<32||!uuid.test(job)||!/^\d{13}$/.test(time)||Math.abs(Date.now()-Number(time))>300000||!/^[a-f0-9]{64}$/.test(sig))return new Response(null,{status:401});
  if(request.headers.get('content-type')!=='image/jpeg')return new Response(null,{status:415});
  if(Number(request.headers.get('content-length'))>MAX)return new Response(null,{status:413});
  let bytes:Buffer;
  try {bytes=await boundedBody(request);} catch {return new Response(null,{status:413});}
  const hash=createHmac('sha256',secret).update('portfolio-photo.'+time+'.'+job+'.').update(bytes).digest();
  if(!timingSafeEqual(hash,Buffer.from(sig,'hex')))return new Response(null,{status:401});
  if(!safeJpeg(bytes))return new Response(null,{status:422});
  const cloud=process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey=process.env.CLOUDINARY_API_KEY;
  const apiSecret=process.env.CLOUDINARY_API_SECRET;
  if(!cloud||cloud!==process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME||!apiKey||!apiSecret)return new Response(null,{status:503});
  cloudinary.config({cloud_name:cloud,api_key:apiKey,api_secret:apiSecret,secure:true});
  // Stable content-based ID, no private job ID or original filename in public URL.
  const group=createHash('sha256').update(job.toLowerCase()).digest('hex').slice(0,20);
  const digest=createHash('sha256').update(bytes).digest('hex');
  try{
    const url=await new Promise<string>((resolve,reject)=>{
      const stream=cloudinary.uploader.upload_stream({
        resource_type:'image',public_id:'realizacje/crm/'+group+'/'+digest,
        overwrite:false,unique_filename:false,
      },(error,result)=>{
        if(error||!result?.secure_url){reject(Error('upload'));return;}
        resolve(result.secure_url);
      });
      stream.on('error',reject);
      stream.end(bytes);
    });
    const parsed=new URL(url);
    if(parsed.origin!=='https://res.cloudinary.com'||!parsed.pathname.startsWith('/'+cloud+'/image/upload/')||!parsed.pathname.endsWith('.jpg')||parsed.search||parsed.hash)throw Error('url');
    return Response.json({url},{headers:{'Cache-Control':'no-store'}});
  }catch{return new Response(null,{status:502});}
}
