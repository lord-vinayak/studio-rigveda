'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the frequency of a given lemma across the Mandalas of the Rig Veda.
 *
 * - analyzeLemmaFrequency - Analyzes the frequency of a specified lemma across Mandalas.
 * - LemmaFrequencyAnalysisInput - Input type for the analysis, specifying the lemma to search for.
 * - LemmaFrequencyAnalysisOutput - Output type, providing a mapping of Mandala IDs to lemma frequencies.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LemmaFrequencyAnalysisInputSchema = z.object({
  lemma: z.string().describe('The lemma to search for (e.g., áyas).'),
});
export type LemmaFrequencyAnalysisInput = z.infer<typeof LemmaFrequencyAnalysisInputSchema>;

const LemmaFrequencyAnalysisOutputSchema = z.record(z.string(), z.number()).describe(
  'A record mapping Mandala IDs (as strings) to the frequency of the lemma in that Mandala.'
);
export type LemmaFrequencyAnalysisOutput = z.infer<typeof LemmaFrequencyAnalysisOutputSchema>;

export async function analyzeLemmaFrequency(input: LemmaFrequencyAnalysisInput): Promise<LemmaFrequencyAnalysisOutput> {
  return analyzeLemmaFrequencyFlow(input);
}

const analyzeLemmaFrequencyPrompt = ai.definePrompt({
  name: 'analyzeLemmaFrequencyPrompt',
  input: {schema: LemmaFrequencyAnalysisInputSchema},
  output: {schema: LemmaFrequencyAnalysisOutputSchema},
  prompt: `You are an expert in analyzing ancient Vedic texts.

  The user will provide a specific lemma (a word or concept), and you will analyze its frequency across the ten Mandalas of the Rig Veda.

  Based on your knowledge, provide a JSON object that maps each Mandala ID (1-10) to the estimated frequency of the specified lemma.

  Lemma: {{{lemma}}}

  Format the output as a JSON object where the keys are Mandala IDs (as strings) and the values are the estimated frequencies (as numbers).`,
});

const analyzeLemmaFrequencyFlow = ai.defineFlow(
  {
    name: 'analyzeLemmaFrequencyFlow',
    inputSchema: LemmaFrequencyAnalysisInputSchema,
    outputSchema: LemmaFrequencyAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analyzeLemmaFrequencyPrompt(input);
    return output!;
  }
);
