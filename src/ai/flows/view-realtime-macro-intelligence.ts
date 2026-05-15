'use server';
/**
 * @fileOverview An AI agent that processes raw market intelligence to provide ranked insights.
 *
 * - viewRealtimeMacroIntelligence - A function that processes an intelligence stream.
 * - ViewRealtimeMacroIntelligenceInput - The input type for the viewRealtimeMacroIntelligence function.
 * - ViewRealtimeMacroIntelligenceOutput - The return type for the viewRealtimeMacroIntelligence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ViewRealtimeMacroIntelligenceInputSchema = z.object({
  intelligenceStream: z
    .string()
    .describe(
      'A raw stream of market intelligence, including news articles, reports, and data snippets.'
    ),
  userQuery: z
    .string()
    .optional()
    .describe('An optional query to filter or focus the intelligence analysis.'),
});
export type ViewRealtimeMacroIntelligenceInput = z.infer<
  typeof ViewRealtimeMacroIntelligenceInputSchema
>;

const ViewRealtimeMacroIntelligenceOutputSchema = z.object({
  semanticSnippets: z
    .array(z.string())
    .describe('Key semantic takeaways and important sentences from the intelligence.'),
  whaleAlertSummaries: z
    .array(z.string())
    .describe('Summaries of significant, high-impact market developments or events (whale alerts).'),
  aiConfidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe('AI\'s confidence in its analysis, on a scale from 0 to 100.'),
  impactScore: z
    .number()
    .min(-100)
    .max(100)
    .describe(
      'A predictive impact score on the market, ranging from -100 (very negative) to 100 (very positive).'
    ),
  rankedTopics: z
    .array(z.string())
    .describe('A list of top identified topics from the intelligence, ranked by relevance/impact.'),
});
export type ViewRealtimeMacroIntelligenceOutput = z.infer<
  typeof ViewRealtimeMacroIntelligenceOutputSchema
>;

export async function viewRealtimeMacroIntelligence(
  input: ViewRealtimeMacroIntelligenceInput
): Promise<ViewRealtimeMacroIntelligenceOutput> {
  return viewRealtimeMacroIntelligenceFlow(input);
}

const macroIntelligencePrompt = ai.definePrompt({
  name: 'macroIntelligencePrompt',
  input: {schema: ViewRealtimeMacroIntelligenceInputSchema},
  output: {schema: ViewRealtimeMacroIntelligenceOutputSchema},
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
  prompt: `You are an expert financial market analyst. Your task is to process a raw stream of market intelligence and extract key insights for a market professional.\n\nAnalyze the provided 'intelligenceStream' and perform the following:

1.  **Semantic Snippets**: Identify and extract the most important semantic snippets or key sentences that summarize the core developments.
2.  **Whale Alert Summaries**: Detect and summarize any significant, high-impact events or 'whale alerts' that could drastically move the market (e.g., major acquisitions, unexpected policy changes, large institutional movements).
3.  **AI Confidence Score**: Provide a confidence score (0-100) indicating how certain you are about your analysis and extracted insights.
4.  **Impact Score**: Assign a predictive market impact score (-100 for extremely negative impact, 100 for extremely positive impact, 0 for neutral) based on the overall sentiment and significance of the intelligence.\n5.  **Ranked Topics**: Identify and list the top 5-10 most relevant topics discussed in the intelligence stream, ranked by their current market impact or relevance.\n\nIf a 'userQuery' is provided, prioritize and focus your analysis to address that specific query, otherwise provide a general overview.\n\nIntelligence Stream: {{{intelligenceStream}}}\n{{#if userQuery}}\nUser Query: {{{userQuery}}}\n{{/if}}\n\nProvide your response in a JSON object matching the following structure and descriptions:

Output Schema: {{{_output_schema}}}`,
});

const viewRealtimeMacroIntelligenceFlow = ai.defineFlow(
  {
    name: 'viewRealtimeMacroIntelligenceFlow',
    inputSchema: ViewRealtimeMacroIntelligenceInputSchema,
    outputSchema: ViewRealtimeMacroIntelligenceOutputSchema,
  },
  async (input) => {
    const {output} = await macroIntelligencePrompt(input);
    return output!;
  }
);
