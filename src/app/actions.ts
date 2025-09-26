"use server";

import { recommendBestFDPlan, RecommendBestFDPlanInput } from "@/ai/flows/recommend-best-fd-plan";
import { z } from "zod";

const inputSchema = z.object({
  investmentAmount: z.number(),
  tenure: z.number(),
  paymentFrequency: z.enum(['On Maturity', 'Monthly', 'Quarterly']),
});

export async function getRecommendationAction(input: RecommendBestFDPlanInput) {
  const parsedInput = inputSchema.safeParse(input);
  if (!parsedInput.success) {
    return { error: "Invalid input" };
  }
  
  try {
    const result = await recommendBestFDPlan(parsedInput.data);
    return { recommendation: result.recommendation };
  } catch (e) {
    console.error(e);
    return { error: "Failed to get recommendation. Please try again." };
  }
}
