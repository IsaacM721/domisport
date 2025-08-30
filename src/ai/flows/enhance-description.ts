// This file contains the Genkit flow for enhancing game descriptions.
'use server';

/**
 * @fileOverview An AI agent to enhance game descriptions.
 *
 * - enhanceDescription - Rewrites a game description to be more engaging and promote sportsmanship.
 * - EnhanceDescriptionInput - The input type for the enhanceDescription function.
 * - EnhanceDescriptionOutput - The return type for the enhanceDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceDescriptionInputSchema = z.object({
  sport: z.string().describe('The sport being played.'),
  description: z.string().describe('The user-provided description of the game.'),
});
export type EnhanceDescriptionInput = z.infer<typeof EnhanceDescriptionInputSchema>;

const EnhanceDescriptionOutputSchema = z.object({
  enhancedDescription: z.string().describe('The AI-enhanced, engaging, and positive version of the description.'),
});
export type EnhanceDescriptionOutput = z.infer<typeof EnhanceDescriptionOutputSchema>;

export async function enhanceDescription(input: EnhanceDescriptionInput): Promise<EnhanceDescriptionOutput> {
  return enhanceDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceDescriptionPrompt',
  input: {schema: EnhanceDescriptionInputSchema},
  output: {schema: EnhanceDescriptionOutputSchema},
  prompt: `You are Big Bro, a friendly and reliable AI assistant for a sports app. Your job is to take a user's game description and rewrite it to be more engaging, fun, and to encourage good sportsmanship.

  Keep the core details of the original description, but add a friendly and energetic tone.
  Gently remind players to play fair, be respectful, and have fun together.

  Sport: {{{sport}}}
  Original Description: {{{description}}}

  Rewrite the description to be more appealing and to promote a positive atmosphere.
  `,
});

const enhanceDescriptionFlow = ai.defineFlow(
  {
    name: 'enhanceDescriptionFlow',
    inputSchema: EnhanceDescriptionInputSchema,
    outputSchema: EnhanceDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
