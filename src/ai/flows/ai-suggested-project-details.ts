'use server';

/**
 * @fileOverview AI-powered project details suggestion flow for startup founders.
 *
 * This file defines a Genkit flow that leverages AI to suggest project details
 * and incentives based on a startup founder's initial project description.
 *
 * @file AISuggestedProjectDetailsFlow - The Genkit flow for suggesting project details.
 * @file AISuggestedProjectDetailsInput - The input type for the flow.
 * @file AISuggestedProjectDetailsOutput - The output type for the flow.
 * @file suggestProjectDetails - The exported async function to call the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISuggestedProjectDetailsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('The initial description of the project provided by the startup founder.'),
});

export type AISuggestedProjectDetailsInput = z.infer<
  typeof AISuggestedProjectDetailsInputSchema
>;

const AISuggestedProjectDetailsOutputSchema = z.object({
  suggestedProjectDetails: z
    .string()
    .describe('AI-suggested details for the project, including incentives.'),
});

export type AISuggestedProjectDetailsOutput = z.infer<
  typeof AISuggestedProjectDetailsOutputSchema
>;

export async function suggestProjectDetails(
  input: AISuggestedProjectDetailsInput
): Promise<AISuggestedProjectDetailsOutput> {
  return aiSuggestedProjectDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectDetailsPrompt',
  input: {schema: AISuggestedProjectDetailsInputSchema},
  output: {schema: AISuggestedProjectDetailsOutputSchema},
  prompt: `You are an AI assistant helping startup founders create compelling project listings.

  Based on the following project description, suggest additional details and incentives to attract the right applicants.

  Project Description: {{{projectDescription}}}

  Focus on highlighting the project's potential, the benefits for applicants, and potential incentives like equity, co-founder status, or other rewards.
  Return the details as a string.
  `,
});

const aiSuggestedProjectDetailsFlow = ai.defineFlow(
  {
    name: 'aiSuggestedProjectDetailsFlow',
    inputSchema: AISuggestedProjectDetailsInputSchema,
    outputSchema: AISuggestedProjectDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
