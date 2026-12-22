import {NextResponse} from "next/server";
import {getDb} from "../../../lib/db";
import {fareExamplesForMeters,passengerClasses} from "../../../lib/fare-engine";
import {enforceApiRateLimit,rateLimitHeaders} from "../../../lib/rate-limit";
export const runtime="nodejs";export const dynamic="force-dynamic";
const codes={tricycle:"ROXAS_TRICYCLE_2024",jeepney:"PUJ_TRADITIONAL_2026_09"};
const respond=(x,status=200,extraHeaders={})=>NextResponse.json(x,{status,headers:{"Cache-Control":"no-store",...extraHeaders}});
export async function GET(req){
 const p=new URL(req.url).searchParams,mode=p.get("mode"),passenger=p.get("passenger"),raw=p.get("distanceMeters");
 if(!Object.hasOwn(codes,mode)||!passengerClasses.includes(passenger)||typeof raw!=="string"||!/^\d{1,6}(?:\.\d{1,2})?$/.test(raw))return respond({error:"Specify valid mode, passenger and distance in meters"},422);
 const meters=Number(raw);if(!Number.isFinite(meters)||meters<1000||meters>100000)return respond({error:"At least 1 km of accepted GPS movement is required before fare examples are shown."},422);
 try{
  const limit=await enforceApiRateLimit(req,{bucket:"gps-fare-read",maxRequests:120,windowSeconds:900});
  if(!limit.allowed)return respond({error:"Too many GPS fare estimates from this connection. Please try again later.",retryAfterSeconds:limit.retryAfterSeconds},429,rateLimitHeaders(limit));
  const r=await getDb().query("SELECT * FROM public.dalan_fare_schedules WHERE schedule_code=$1 AND verification_status IN ('provisional','verified') AND effective_from<=CURRENT_DATE",[codes[mode]]);
  if(!r.rowCount)return respond({error:"Fare schedule unavailable"},404);
  const s=r.rows[0],scenarios=fareExamplesForMeters(s,meters,passenger);
  return respond({
   mode,passenger,measuredKm:(meters/1000).toFixed(3),distanceMeters:Math.round(meters),
   scenarios,sameFare:scenarios[0].amountPhp===scenarios[1].amountPhp,source:s.source_name,rateStatus:s.verification_status,
   warning:"These are hypothetical adjacent WHOLE-KILOMETER fare examples, not a legally established fare range. GPS movement may omit slow travel or coverage gaps and differs from official franchised-route distance. The legally applicable rule for fractional kilometers, vehicle class, and route or special-trip conditions must be confirmed. No automatic charges.",
   privacy:"Raw coordinates, route history and plate details are never sent by this GPS fare estimator. Only measured distance in meters, passenger category and transport mode are sent to calculate these examples."
  });
 }catch{return respond({error:"GPS fare service temporarily unavailable"},503);}
}
