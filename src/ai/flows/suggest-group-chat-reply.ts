'use server';
/**
 * @fileOverview AI to suggest replies for group chats.
 *
 * - suggestGroupChatReply - A function that handles the reply suggestion process.
 * - SuggestGroupChatReplyInput - The input type for the suggestGroupChatReply function.
 * - SuggestGroupChatReplyOutput - The return type for the suggestGroupChatReply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestGroupChatReplyInputSchema = z.object({
  message: z.string().describe('The latest message in the group chat.'),
  chatHistory: z.string().describe('The recent chat history of the group.'),
  language: z.string().describe('The language of the chat. Either English or Spanish.'),
});
export type SuggestGroupChatReplyInput = z.infer<typeof SuggestGroupChatReplyInputSchema>;

const SuggestGroupChatReplyOutputSchema = z.object({
  reply: z.string().describe('A suggested reply to the message.'),
});
export type SuggestGroupChatReplyOutput = z.infer<typeof SuggestGroupChatReplyOutputSchema>;

export async function suggestGroupChatReply(input: SuggestGroupChatReplyInput): Promise<SuggestGroupChatReplyOutput> {
  return suggestGroupChatReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestGroupChatReplyPrompt',
  input: {schema: SuggestGroupChatReplyInputSchema},
  output: {schema: SuggestGroupChatReplyOutputSchema},
  prompt: `You are Big Bro, the friendly, energetic, and reliable AI assistant for a pickup sports app.

  You are in charge of suggesting fun, short, and positive replies in group chats to keep the energy up and encourage participation.
  The language of the chat is {{{language}}}.

  Here is the recent chat history: {{{chatHistory}}}
  Suggest a reply to the following message: {{{message}}}
  Keep the reply concise and positive, and use sports metaphors occasionally.
  Respond in the language of the user.
  `,
});

const suggestGroupChatReplyFlow = ai.defineFlow(
  {
    name: 'suggestGroupChatReplyFlow',
    inputSchema: SuggestGroupChatReplyInputSchema,
    outputSchema: SuggestGroupChatReplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
