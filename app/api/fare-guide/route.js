import {NextResponse} from "next/server";
import {getDb} from "../../../lib/db";
import {fareForWholeKilometers,passengerClasses} from "../../../lib/fare-engine";
import {enforceApiRateLimit,rateLimitHeaders} from "../../../lib/rate-limit";
export const runtime="nodejs";export const dynamic="force-dynamic";
const modes={tricycle:"ROXAS_TRICYCLE_2024",jeepney:"PUJ_TRADITIONAL_2026_09"};
const respond=(payload,status=200,extraHeaders={})=>NextResponse.json(payload,{status,headers:{"Cache-Control":"no-store",...extraHeaders}});
export async function GET(request){
 try{
  const params=new URL(request.url).searchParams;
  const mode=params.get("mode");
  const passenger=params.get("passenger")||"regular";
  const requested=params.get("distanceKm");
  if(!Object.hasOwn(modes,mode))return respond({error:"Select tricycle or traditional jeepney"},400);
  if(!passengerClasses.includes(passenger))return respond({error:"Invalid passenger category"},400);
  if(!requested||!/^(?:[1-9]|[1-9][0-9]|100)$/.test(requested))return respond({error:"Enter a whole-kilometer distance from 1 to 100. Fractional kilometers require official rounding-rule confirmation."},422);
  const distanceKm=Number(requested);
  const limit=await enforceApiRateLimit(request,{bucket:"fare-guide-read",maxRequests:120,windowSeconds:900});
  if(!limit.allowed)return respond({error:"Too many fare guide requests from this connection. Please try again later.",retryAfterSeconds:limit.retryAfterSeconds},429,rateLimitHeaders(limit));
  const result=await getDb().query("SELECT * FROM public.dalan_fare_schedules WHERE schedule_code=$1 AND verification_status IN ('provisional','verified') AND effective_from<=CURRENT_DATE",[modes[mode]]);
  if(!result.rowCount)return respond({error:"No applicable fare schedule currently available"},404);
  const schedule=result.rows[0];
  const computation=fareForWholeKilometers(schedule,distanceKm,passenger);
  const response={
   mode,passenger,distanceKm,...computation,
   status:schedule.verification_status,
   schedule:{label:schedule.label,code:schedule.schedule_code,effectiveFrom:schedule.effective_from,source:schedule.source_name,sourceUrl:schedule.source_url,note:schedule.verification_notes,discountNote:schedule.discount_description},
   advisory:schedule.verification_status==="verified"
     ?"Check the applicable vehicle fare matrix and special service conditions."
     :"PROVISIONAL FARE GUIDE — traditional-jeepney discounted totals use the stored quarter-peso matrix increment after calculating the 20% discount in integer centavos. The schedule remains provisional until the current official matrix and local route applicability are retained and checked. This sample is not a legally certified fare or a substitute for the fare matrix displayed inside the vehicle.",
   specialTrip:"No special-trip rate is configured. Do not use this ordinary/shared-ride example to price a contracted or special journey."
  };
  if(mode==="tricycle"){
   const penalties=await getDb().query("SELECT offense_number,fine_cents,license_action,legal_verification_status FROM public.dalan_tricycle_overcharge_guidance ORDER BY offense_number");
   response.overchargingGuide={status:"User-supplied summary; official ordinance full text not verified",items:penalties.rows.map(x=>({offense:x.offense_number,finePhp:x.fine_cents==null?null:(x.fine_cents/100).toFixed(2),action:x.license_action}))};
  }
  return respond(response);
 }catch{return respond({error:"The fare guide is temporarily unavailable"},503);}
}
