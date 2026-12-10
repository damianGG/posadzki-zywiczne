import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { createAdminSession, verifyAdminSession, cookieName } from "@/lib/admin-realization-session";
export const runtime="nodejs";
const headers={"Cache-Control":"no-store"};
const sessionSecret=()=>process.env.ADMIN_SESSION_SECRET;
export async function POST(request:NextRequest){
  try{
    const configured=process.env.ADMIN_PASSWORD,secret=sessionSecret();
    if(!configured||configured.length<12||!secret||secret.length<32)return NextResponse.json({success:false,error:"Panel wymaga konfiguracji hasła i sekretu sesji"},{status:503,headers});
    const {password}=await request.json();
    if(typeof password!=="string"||password.length>500)return NextResponse.json({success:false,error:"Nieprawidłowe hasło"},{status:401,headers});
    const hash=(s:string)=>createHash("sha256").update(s).digest();
    if(!timingSafeEqual(hash(password),hash(configured)))return NextResponse.json({success:false,error:"Nieprawidłowe hasło"},{status:401,headers});
    const response=NextResponse.json({success:true,token:"session",message:"Zalogowano pomyślnie"},{headers});
    response.cookies.set(cookieName,await createAdminSession(secret),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:8*3600});
    return response;
  }catch{return NextResponse.json({success:false,error:"Błąd logowania"},{status:400,headers});}
}
export async function GET(request:NextRequest){
  const authenticated=await verifyAdminSession(request.cookies.get(cookieName)?.value,sessionSecret());
  return NextResponse.json({authenticated},{headers});
}
export async function DELETE(){
  const response=NextResponse.json({success:true},{headers});
  response.cookies.set(cookieName,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:0});
  return response;
}
