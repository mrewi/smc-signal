'use server';
/**
 * @fileOverview Explains the reasoning behind a trading signal using AI.
 *
 * - explainSignalReasoning - A function that explains the signal reasoning.
 * - ExplainSignalReasoningInput - The input type for the explainSignalReasoning function.
 * - ExplainSignalReasoningOutput - The return type for the explainSignalReasoning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainSignalReasoningInputSchema = z.object({
  pair: z.string().describe('The trading pair (e.g., BTCUSDT).'),
  timeframe: z.string().describe('The timeframe of the signal (e.g., 15m, 1h).'),
  direction: z.enum(['BUY', 'SELL']).describe('The direction of the signal.'),
  marketStructureBreak: z.boolean().describe('Whether a market structure break occurred.'),
  liquiditySweep: z.boolean().describe('Whether a liquidity sweep occurred.'),
  displacement: z.boolean().describe('Whether a displacement occurred.'),
  orderBlock: z.boolean().describe('Whether an order block is present.'),
  premiumDiscount: z.boolean().describe('Whether the price is in a premium or discount zone.'),
});

export type ExplainSignalReasoningInput = z.infer<typeof ExplainSignalReasoningInputSchema>;

const ExplainSignalReasoningOutputSchema = z.object({
  confluenceChecklist: z.object({
    marketStructureBreak: z.boolean().describe('Whether a market structure break occurred.'),
    liquiditySweep: z.boolean().describe('Whether a liquidity sweep occurred.'),
    displacement: z.boolean().describe('Whether a displacement occurred.'),
    orderBlock: z.boolean().describe('Whether an order block is present.'),
    premiumDiscount: z.boolean().describe('Whether the price is in a premium or discount zone.'),
  }).describe('A checklist of confluences that support the signal.'),
  explanation: z.string().describe('A textual explanation of the market events leading to the signal.'),
});

export type ExplainSignalReasoningOutput = z.infer<typeof ExplainSignalReasoningOutputSchema>;

export async function explainSignalReasoning(input: ExplainSignalReasoningInput): Promise<ExplainSignalReasoningOutput> {
  return explainSignalReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainSignalReasoningPrompt',
  input: {schema: ExplainSignalReasoningInputSchema},
  output: {schema: ExplainSignalReasoningOutputSchema},
  prompt: `You are an expert trading signal analyst. You are provided with information about a trading signal and your job is to provide the reasoning behind the signal.

  Here's information about the signal:
  Pair: {{{pair}}}
  Timeframe: {{{timeframe}}}
  Direction: {{{direction}}}

  Confluence Checklist:
  Market Structure Break: {{{marketStructureBreak}}}
  Liquidity Sweep: {{{liquiditySweep}}}
  Displacement: {{{displacement}}}
  Order Block: {{{orderBlock}}}
  Premium/Discount: {{{premiumDiscount}}}

  Based on the information above, explain why this signal was generated. Provide a short textual explanation of the market events that led to this signal. Also populate the confluenceChecklist object with the values provided in the input.

  The confluenceChecklist output should exactly match the input values. The explanation should be concise and trader-focused.
  `,
});

const explainSignalReasoningFlow = ai.defineFlow(
  {
    name: 'explainSignalReasoningFlow',
    inputSchema: ExplainSignalReasoningInputSchema,
    outputSchema: ExplainSignalReasoningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
