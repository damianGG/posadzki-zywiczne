import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHmac} from 'node:crypto'
import {stripTypeScriptTypes} from 'node:module'
import {EventEmitter} from 'node:events'

// No real network calls or Cloudinary credentials.
const original=await readFile(new URL('../app/api/crm/portfolio-photo/route.ts',import.meta.url),'utf8')
const source=stripTypeScriptTypes(original.replace("import {v2 as cloudinary} from 'cloudinary';","const cloudinary=globalThis.__photoTestCloudinary;"),{mode:'strip'})
const uploads=[]
globalThis.__photoTestCloudinary={
  config(){},
  uploader:{upload_stream(options,callback){
    const stream=new EventEmitter()
    stream.end=bytes=>{
      uploads.push({options,bytes})
      callback(null,{secure_url:'https://res.cloudinary.com/test-cloud/image/upload/v1/'+options.public_id+'.jpg'})
    }
    return stream
  }}
}
const {POST}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
const secret='test-secret-'.repeat(4)
process.env.CRM_PORTFOLIO_SECRET=secret
process.env.CLOUDINARY_CLOUD_NAME='test-cloud'
process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME='test-cloud'
process.env.CLOUDINARY_API_KEY='test-key'
process.env.CLOUDINARY_API_SECRET='test-secret'
const job='12345678-9abc-4def-8123-456789abcdef'
const jpg=Buffer.from(await readFile(new URL('./photo-fixture.txt',import.meta.url),'utf8'),'base64')
const signature=(bytes,time,jobId)=>createHmac('sha256',secret).update('portfolio-photo.'+time+'.'+jobId+'.').update(bytes).digest('hex')
function request(bytes,{time=Date.now().toString(),jobId=job,signed=signature(bytes,time,jobId),type='image/jpeg'}={}){
  return new Request('https://example.test/api/crm/portfolio-photo',{method:'POST',headers:{'content-type':type,'x-portfolio-time':time,'x-portfolio-job':jobId,'x-portfolio-signature':signed},body:bytes})
}
test('rejects invalid HMAC, stale timestamp and modified bytes without upload',async()=>{
  assert.equal((await POST(request(jpg,{signed:'0'.repeat(64)}))).status,401)
  assert.equal((await POST(request(jpg,{time:String(Date.now()-600000)}))).status,401)
  const time=Date.now().toString()
  const changed=Buffer.from(jpg);changed[30]^=1
  assert.equal((await POST(request(changed,{time,signed:signature(jpg,time,job)}))).status,401)
  assert.equal(uploads.length,0)
})
test('rejects inappropriate format, EXIF metadata and oversized body',async()=>{
  assert.equal((await POST(request(jpg,{type:'image/png'}))).status,415)
  const exif=Buffer.concat([jpg.subarray(0,2),Buffer.from([255,225,0,8,69,120,105,102,0,0]),jpg.subarray(2)])
  assert.equal((await POST(request(exif))).status,422)
  assert.equal((await POST(request(Buffer.alloc(3_500_001)))).status,413)
  assert.equal(uploads.length,0)
})
test('authentic JPEG uploads without incoming transforms; same bytes map to same public ID',async()=>{
  const first=await POST(request(jpg))
  assert.equal(first.status,200)
  const firstUrl=(await first.json()).url
  assert.match(firstUrl,/^https:\/\/res\.cloudinary\.com\/test-cloud\/image\/upload\/v1\/realizacje\/crm\//)
  const second=await POST(request(jpg))
  assert.equal((await second.json()).url,firstUrl)
  assert.deepEqual(uploads[0].bytes,jpg)
  assert.equal(uploads[0].options.overwrite,false)
  assert.equal(uploads[0].options.transformation,undefined)
  assert.equal(uploads[0].options.public_id.includes(job),false)
})
