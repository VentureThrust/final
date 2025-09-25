'use server';

/**
 * @fileOverview An AI agent for generating user profiles based on chatbot interactions.
 *
 * - generateProfile - A function that orchestrates the profile generation process.
 * - GenerateProfileInput - The input type for the generateProfile function.
 * - GenerateProfileOutput - The return type for the generateProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfileInputSchema = z.object({
  name: z.string().describe('The user\'s name.'),
  startup: z.string().describe('The name of the user\'s startup.'),
  experience: z.string().describe('The user\'s previous experience.'),
  skills: z.string().describe('A comma separated list of the user\'s skills.'),
  lookingFor: z.string().describe('What the user is looking for in a co-founder or team member.'),
  startupDescription: z.string().describe('A detailed description of the user\'s startup.'),
  college: z.string().describe('The college the user attended.'),
  companies: z.string().describe('The companies the user has worked with.'),
});
export type GenerateProfileInput = z.infer<typeof GenerateProfileInputSchema>;

const GenerateProfileOutputSchema = z.object({
  profile: z.string().describe('A comprehensive profile of the user, including their startup, skills, and experience.'),
});
export type GenerateProfileOutput = z.infer<typeof GenerateProfileOutputSchema>;

export async function generateProfile(input: GenerateProfileInput): Promise<GenerateProfileOutput> {
  return generateProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfilePrompt',
  input: {schema: GenerateProfileInputSchema},
  output: {schema: GenerateProfileOutputSchema},
  prompt: `You are an AI assistant designed to create user profiles for a startup collaboration platform.

  Based on the information provided, generate a comprehensive and engaging profile that highlights the user\'s skills, experience, and startup.

  Name: {{{name}}}
  Startup: {{{startup}}}
  Experience: {{{experience}}}
  Skills: {{{skills}}}
  Looking For: {{{lookingFor}}}
  Startup Description: {{{startupDescription}}}
  College: {{{college}}}
  Companies: {{{companies}}}

  Profile:
`,
});

const generateProfileFlow = ai.defineFlow(
  {
    name: 'generateProfileFlow',
    inputSchema: GenerateProfileInputSchema,
    outputSchema: GenerateProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
