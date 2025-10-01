'use server';

/**
 * @fileOverview A flow for analyzing activity notes using AI to determine sentiment, emotional state, and recurring themes.
 *
 * - analyzeActivityNotes - A function that analyzes activity notes and extracts insights.
 * - AnalyzeActivityNotesInput - The input type for the analyzeActivityNotes function.
 * - AnalyzeActivityNotesOutput - The return type for the analyzeActivityNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeActivityNotesInputSchema = z.object({
  notes: z
    .string()
    .describe('The notes entered by the user for a specific activity.'),
});
export type AnalyzeActivityNotesInput = z.infer<typeof AnalyzeActivityNotesInputSchema>;

const AnalyzeActivityNotesOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'negative', 'neutral'])
    .describe('The overall sentiment of the notes.'),
  emotionalState: z
    .string()
    .describe('The emotional state expressed in the notes.'),
  recurringThemes: z
    .string()
    .describe('The recurring themes or topics found in the notes.'),
});
export type AnalyzeActivityNotesOutput = z.infer<typeof AnalyzeActivityNotesOutputSchema>;

export async function analyzeActivityNotes(
  input: AnalyzeActivityNotesInput
): Promise<AnalyzeActivityNotesOutput> {
  return analyzeActivityNotesFlow(input);
}

const analyzeActivityNotesPrompt = ai.definePrompt({
  name: 'analyzeActivityNotesPrompt',
  input: {schema: AnalyzeActivityNotesInputSchema},
  output: {schema: AnalyzeActivityNotesOutputSchema},
  prompt: `You are an AI assistant that analyzes activity notes to determine sentiment, emotional state, and recurring themes.

  Analyze the following notes:
  {{notes}}

  Determine the sentiment (positive, negative, or neutral), emotional state, and recurring themes.
  Return the result in JSON format.

  Sentiment: {{sentiment}}
  Emotional state: {{emotionalState}}
  Recurring themes: {{recurringThemes}}`,
});

const analyzeActivityNotesFlow = ai.defineFlow(
  {
    name: 'analyzeActivityNotesFlow',
    inputSchema: AnalyzeActivityNotesInputSchema,
    outputSchema: AnalyzeActivityNotesOutputSchema,
  },
  async input => {
    const {output} = await analyzeActivityNotesPrompt(input);
    return output!;
  }
);
