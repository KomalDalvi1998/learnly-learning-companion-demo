import {describe,it,expect} from "vitest";
import {agentInputSchema} from "./agent-input";
import {runLearningAgent} from "./agent.server";
import type {SupabaseClient} from "@supabase/supabase-js";

describe("Migrated learning assistant boundaries",()=>{
 it("rejects invalid child identifiers before calling the assistant",()=>{
  expect(agentInputSchema.safeParse({childId:"other-child"}).success).toBe(false);
 });
 it("rejects unsupported assistant actions",()=>{
  expect(agentInputSchema.safeParse({childId:"00000000-0000-4000-8000-000000000001",action:"delete_family"}).success).toBe(false);
 });
 it("returns a clear configuration failure without making an external request",async()=>{
  const original=process.env["GEMINI_API_KEY"];
  delete process.env["GEMINI_API_KEY"];
  try {
   const result=await runLearningAgent({} as SupabaseClient,"test",agentInputSchema.parse({childId:"00000000-0000-4000-8000-000000000001"}));
   expect(result).toMatchObject({status:503,payload:{error:"missing_gemini_key"}});
  } finally {if(original!==undefined)process.env["GEMINI_API_KEY"]=original;}
 });
});
