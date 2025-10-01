'use server'

import { analyzeActivityNotes, type AnalyzeActivityNotesOutput } from '@/ai/flows/analyze-activity-notes';

export async function runAnalysis(notes: string): Promise<AnalyzeActivityNotesOutput | { error: string } | null> {
  if (!notes.trim()) {
    return null;
  }
  try {
    const result = await analyzeActivityNotes({ notes });
    return result;
  } catch (error) {
    console.error("AI analysis failed:", error);
    return { error: 'Failed to analyze notes.' };
  }
}
