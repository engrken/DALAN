import {NextResponse} from "next/server";
export function GET() {
  return NextResponse.json({
    service:"roxasgo",status:"ok",phase:"restricted-client-pilot",
    databaseFeatures:false,verifiedTransitData:false,liveVehicleData:false,
    timestamp:new Date().toISOString()
  },{headers:{"Cache-Control":"no-store"}});
}
