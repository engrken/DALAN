import {NextResponse} from "next/server";
import {timingSafeEqual} from "node:crypto";
import {runPruneExpiredRecords} from "../../../../lib/prune-expired";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(request){
 const secret=process.env.CRON_SECRET||"",auth=request.headers.get("authorization")||"";
 const a=Buffer.from(auth),b=Buffer.from("Bearer "+secret);
 if(!secret||a.length!==b.length||!timingSafeEqual(a,b))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{
  const result=await runPruneExpiredRecords();
  return NextResponse.json({ok:true,...result},{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Cleanup failed"},{status:503});}
}
