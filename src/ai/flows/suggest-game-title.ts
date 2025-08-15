'use server';

/**
 * @fileOverview Suggests catchy titles for game listings using an AI tool to encourage participation.
 *
 * - suggestGameTitle - A function that handles the game title suggestion process.
 * - SuggestGameTitleInput - The input type for the suggestGameTitle function.
 * - SuggestGameTitleOutput - The return type for the suggestGameTitle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestGameTitleInputSchema = z.object({
  sport: z.string().describe('The sport being played.'),
  location: z.string().describe('The location where the game is being played.'),
  level: z.string().describe('The skill level of the game (e.g., beginner, intermediate, advanced).'),
  description: z.string().describe('The description of the game.'),
});
export type SuggestGameTitleInput = z.infer<typeof SuggestGameTitleInputSchema>;

const SuggestGameTitleOutputSchema = z.object({
  title: z.string().describe('A catchy title for the game listing (under 45 characters).'),
  subtitle: z.string().describe('A subtitle for the game listing (under 120 characters).'),
  hashtags: z.array(z.string()).describe('An array of 4-6 short, sport-relevant hashtags.'),
});
export type SuggestGameTitleOutput = z.infer<typeof SuggestGameTitleOutputSchema>;

export async function suggestGameTitle(input: SuggestGameTitleInput): Promise<SuggestGameTitleOutput> {
  return suggestGameTitleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestGameTitlePrompt',
  input: {schema: SuggestGameTitleInputSchema},
  output: {schema: SuggestGameTitleOutputSchema},
  prompt: `You are Big Bro, the friendly AI assistant for a pickup sports app. You are helping a host create a game listing.

Suggest a catchy title (under 45 characters) and subtitle (under 120 characters) for the game listing, and suggest 4-6 relevant hashtags.

Sport: {{{sport}}}
Location: {{{location}}}
Level: {{{level}}}
Description: {{{description}}}

Respond in JSON format.
{
  "title": "title",
  "subtitle": "subtitle",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4"]
}
`,
});

const suggestGameTitleFlow = ai.defineFlow(
  {
    name: 'suggestGameTitleFlow',
    inputSchema: SuggestGameTitleInputSchema,
    outputSchema: SuggestGameTitleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
