'use server';
/**
 * @fileOverview This file implements a Genkit flow for summarizing text content.
 *
 * - summarizeNote - A function that generates a concise summary of input text.
 * - NoteSummarizationInput - The input type for the summarizeNote function.
 * - NoteSummarizationOutput - The return type for the summarizeNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NoteSummarizationInputSchema = z.object({
  text: z.string().describe('The text content to be summarized.'),
});
export type NoteSummarizationInput = z.infer<typeof NoteSummarizationInputSchema>;

const NoteSummarizationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided text.'),
});
export type NoteSummarizationOutput = z.infer<typeof NoteSummarizationOutputSchema>;

export async function summarizeNote(input: NoteSummarizationInput): Promise<NoteSummarizationOutput> {
  return noteSummarizationFlow(input);
}

const summarizeNotePrompt = ai.definePrompt({
  name: 'summarizeNotePrompt',
  input: {schema: NoteSummarizationInputSchema},
  output: {schema: NoteSummarizationOutputSchema},
  prompt: `You are a helpful assistant that summarizes text. Your goal is to provide a concise summary that captures the main points of the provided text, while maintaining context and key information.

Text to summarize:
---
{{{text}}}
---

Provide a concise summary in a paragraph.
`,
});

const noteSummarizationFlow = ai.defineFlow(
  {
    name: 'noteSummarizationFlow',
    inputSchema: NoteSummarizationInputSchema,
    outputSchema: NoteSummarizationOutputSchema,
  },
  async input => {
    const {output} = await summarizeNotePrompt(input);
    return output!;
  }
);
