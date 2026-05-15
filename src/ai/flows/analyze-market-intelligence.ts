'use server';
/**
 * @fileOverview An AI-driven reasoning tool that extracts entities, clusters topics,
 * and provides predictive impact scores on incoming intelligence streams.
 *
 * - analyzeMarketIntelligence - A function that processes market intelligence.
 * - AnalyzeMarketIntelligenceInput - The input type for the analyzeMarketIntelligence function.
 * - AnalyzeMarketIntelligenceOutput - The return type for the analyzeMarketIntelligence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMarketIntelligenceInputSchema = z.object({
  intelligenceText: z
    .string()
    .describe(
      'The market intelligence text (e.g., news article, report snippet) to analyze.'
    ),
});
export type AnalyzeMarketIntelligenceInput = z.infer<
  typeof AnalyzeMarketIntelligenceInputSchema
>;

const AnalyzeMarketIntelligenceOutputSchema = z.object({
  extractedEntities: z
    .array(z.string())
    .describe('List of key entities extracted from the intelligence.'),
  clusteredTopics: z
    .array(z.string())
    .describe('List of clustered topics identified in the intelligence.'),
  sentimentImpact: z
    .object({
      score: z
        .number()
        .describe(
          'A numerical score representing the market sentiment impact, e.g., -1.0 (very negative) to 1.0 (very positive).'
        ),
      label: z
        .enum(['positive', 'negative', 'neutral', 'mixed'])
        .describe('A qualitative label for the market sentiment impact.'),
    })
    .describe('Predictive impact score and label on market sentiment.'),
});
export type AnalyzeMarketIntelligenceOutput = z.infer<
  typeof AnalyzeMarketIntelligenceOutputSchema
>;

export async function analyzeMarketIntelligence(
  input: AnalyzeMarketIntelligenceInput
): Promise<AnalyzeMarketIntelligenceOutput> {
  return analyzeMarketIntelligenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMarketIntelligencePrompt',
  input: {schema: AnalyzeMarketIntelligenceInputSchema},
  output: {schema: AnalyzeMarketIntelligenceOutputSchema},
  prompt: `You are an expert market analyst assistant tasked with analyzing incoming market intelligence.

Your goal is to extract key entities, cluster relevant topics, and provide a predictive impact score on overall market sentiment based on the provided text.

Intelligence Text: {{{intelligenceText}}}`,
});

const analyzeMarketIntelligenceFlow = ai.defineFlow(
  {
    name: 'analyzeMarketIntelligenceFlow',
    inputSchema: AnalyzeMarketIntelligenceInputSchema,
    outputSchema: AnalyzeMarketIntelligenceOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
