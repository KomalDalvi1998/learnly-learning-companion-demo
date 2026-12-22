import { z } from "zod";
export const agentInputSchema = z.object({
 childId: z.string().uuid(), action: z.enum(["chat","generate_profile","generate_path","generate_plan","teach"]).default("chat"),
 message: z.string().max(12000).default(""), library: z.array(z.object({id:z.string(),title:z.string(),subject:z.string(),minutes:z.number(),skill:z.string(),minAge:z.number()})).max(100).default([])
});
export type AgentInput = z.infer<typeof agentInputSchema>;

const recommendationSchema = z.object({
  activityId: z.string(),
  title: z.string(),
  why: z.string(),
  generated: z.boolean().optional(),
  subject: z.string().optional(),
  description: z.string().optional(),
});

export const agentPayloadSchema = z.object({
  reply: z.string().min(1),
  recommendations: z.array(recommendationSchema).optional(),
  profile: z
    .object({
      approach: z.string(),
      startingLevel: z.string(),
      learningAreas: z.array(z.string()),
      schedule: z.string(),
      notes: z.string(),
    })
    .optional(),
  path: z
    .object({
      title: z.string(),
      summary: z.string(),
      goals: z.array(
        z.object({
          subject: z.string(),
          goal: z.string(),
          milestones: z.array(z.string()),
        }),
      ),
    })
    .optional(),
  plan: z
    .array(
      z.object({
        activityId: z.string(),
        day: z.number().int().min(0).max(6),
        note: z.string().optional(),
        generated: z.boolean().optional(),
        title: z.string().optional(),
      }),
    )
    .optional(),
});


export const agentFailureSchema = z.object({error:z.string(),message:z.string(),status:z.number().optional()});
