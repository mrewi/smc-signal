"use server";

import { explainSignalReasoning, type ExplainSignalReasoningInput, type ExplainSignalReasoningOutput } from "@/ai/flows/explain-signal-reasoning";

export async function getSignalExplanation(input: ExplainSignalReasoningInput): Promise<ExplainSignalReasoningOutput> {
  try {
    const output = await explainSignalReasoning(input);
    return output;
  } catch (error) {
    console.error("Error getting signal explanation:", error);
    throw new Error("Failed to get signal explanation from AI.");
  }
}
