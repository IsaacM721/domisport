// This is a server-side file!
'use server';

/**
 * @fileOverview A hashtag generator AI agent.
 *
 * - generateHashtags - A function that generates relevant hashtags for game listings.
 * - GenerateHashtagsInput - The input type for the generateHashtags function.
 * - GenerateHashtagsOutput - The return type for the generateHashtags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHashtagsInputSchema = z.object({
  activity: z.string().describe('The type of activity or sport being played.'),
  location: z.string().describe('The location where the game is taking place.'),
  level: z.string().describe('The skill level of the game (e.g., beginner, intermediate, advanced).'),
});
export type GenerateHashtagsInput = z.infer<typeof GenerateHashtagsInputSchema>;

const GenerateHashtagsOutputSchema = z.object({
  hashtags: z.array(z.string()).describe('An array of relevant hashtags for the game listing.'),
});
export type GenerateHashtagsOutput = z.infer<typeof GenerateHashtagsOutputSchema>;

export async function generateHashtags(input: GenerateHashtagsInput): Promise<GenerateHashtagsOutput> {
  return generateHashtagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHashtagsPrompt',
  input: {schema: GenerateHashtagsInputSchema},
  output: {schema: GenerateHashtagsOutputSchema},
  prompt: `You are a social media expert specializing in hashtag generation for sports and recreational activities.

  Based on the following information about a game, generate 4-6 relevant and engaging hashtags to increase its discoverability.

  Activity: {{{activity}}}
  Location: {{{location}}}
  Level: {{{level}}}

  Ensure the hashtags are short, sport-relevant, and avoid generic terms. Focus on creating a mix of popular and niche hashtags.
  Your response should be only the array of hashtags.`,
});

const generateHashtagsFlow = ai.defineFlow(
  {
    name: 'generateHashtagsFlow',
    inputSchema: GenerateHashtagsInputSchema,
    outputSchema: GenerateHashtagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
