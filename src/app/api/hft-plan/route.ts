import plan from "@/data/hft-plan.json";
export const dynamic = "force-static";
export function GET(){
 return Response.json(plan,{headers:{"Access-Control-Allow-Origin":"*","Cache-Control":"public, max-age=300"}});
}
