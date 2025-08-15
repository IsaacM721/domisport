// This file contains the Genkit flow for moderating messages by rephrasing toxic or inappropriate content into positive alternatives.

'use server';

/**
 * @fileOverview A message moderation AI agent.
 *
 * - moderateMessage - A function that moderates a given message.
 * - ModerateMessageInput - The input type for the moderateMessage function.
 * - ModerateMessageOutput - The return type for the moderateMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateMessageInputSchema = z.object({
  message: z.string().describe('The message to be moderated.'),
  language: z.string().describe('The language of the message (e.g., English, Spanish).'),
});
export type ModerateMessageInput = z.infer<typeof ModerateMessageInputSchema>;

const ModerateMessageOutputSchema = z.object({
  moderatedMessage: z.string().describe('The moderated, positive version of the message.'),
  isToxic: z.boolean().describe('Whether the original message was considered toxic or inappropriate.'),
});
export type ModerateMessageOutput = z.infer<typeof ModerateMessageOutputSchema>;

export async function moderateMessage(input: ModerateMessageInput): Promise<ModerateMessageOutput> {
  return moderateMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moderateMessagePrompt',
  input: {schema: ModerateMessageInputSchema},
  output: {schema: ModerateMessageOutputSchema},
  prompt: `You are Big Bro, a friendly and reliable AI assistant specializing in moderating messages in a sports app.

  You will receive a message and your task is to rephrase it into a positive and respectful alternative while keeping the original meaning.
  Determine if the original message is toxic or inappropriate and set the isToxic boolean appropriately.
  Respond in the same language as the input message.
  If the original message is already positive and appropriate, return it without changes and set isToxic to false.

  Message: {{{message}}}
  Language: {{{language}}}
  `,
});

const moderateMessageFlow = ai.defineFlow(
  {
    name: 'moderateMessageFlow',
    inputSchema: ModerateMessageInputSchema,
    outputSchema: ModerateMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
