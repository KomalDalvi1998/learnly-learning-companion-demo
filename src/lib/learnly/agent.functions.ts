import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { agentInputSchema, agentPayloadSchema, agentFailureSchema } from "./agent-input";
export const invokeLearningAgent = createServerFn({method:"POST"})
 .middleware([requireSupabaseAuth])
 .inputValidator((input: unknown) => agentInputSchema.parse(input))
 .handler(async ({data,context}) => {
  const {runLearningAgent} = await import("./agent.server");
  const response = await runLearningAgent(context.supabase,context.userId,data);
  return response.status === 200 ? agentPayloadSchema.parse(response.payload) : agentFailureSchema.parse(response.payload);
 });
