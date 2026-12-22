import { createFileRoute } from "@tanstack/react-router";
import { agentInputSchema } from "@/lib/learnly/agent-input";

const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization,x-client-info,apikey,content-type","Access-Control-Allow-Methods":"POST,OPTIONS","Cache-Control":"no-store"};
export const Route = createFileRoute("/api/public/learnly-agent")({
 server:{handlers:{
  OPTIONS: () => new Response(null,{status:204,headers:cors}),
  POST: async ({request}) => {
   const respond = (status:number,payload:unknown) => Response.json(payload,{status,headers:cors});
   const auth = request.headers.get("authorization");
   if (!auth?.startsWith("Bearer ")) return respond(401,{error:"unauthenticated",message:"Sign in before using the learning assistant."});
   const url = process.env["SUPABASE_URL"];
   const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
   if (!url || !key) return respond(503,{error:"not_configured",message:"Lovable Cloud is not connected."});
   const {createClient} = await import("@supabase/supabase-js");
   const client = createClient(url,key,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
   const {data:user,error} = await client.auth.getUser(auth.slice(7));
   if (error || !user.user) return respond(401,{error:"unauthenticated",message:"Sign in before using the learning assistant."});
   const input = agentInputSchema.safeParse(await request.json().catch(()=>null));
   if (!input.success) return respond(400,{error:"invalid_request",message:"Provide a valid child profile and request."});
   const {runLearningAgent} = await import("@/lib/learnly/agent.server");
   const result = await runLearningAgent(client,user.user.id,input.data);
   return respond(result.status,result.payload);
  }
 }}
});
