'use server';

/**
 * @fileOverview AI flow for generating short, exciting, and relevant push notification copy to encourage users to join games.
 *
 * - generatePushNotification - A function that generates push notification copy.
 * - GeneratePushNotificationInput - The input type for the generatePushNotification function.
 * - GeneratePushNotificationOutput - The return type for the generatePushNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePushNotificationInputSchema = z.object({
  gameName: z.string().describe('The name of the game.'),
  sport: z.string().describe('The sport being played (e.g., soccer, volleyball).'),
  location: z.string().describe('The location where the game is being played.'),
  time: z.string().describe('The time the game is being played.'),
  spotsAvailable: z.number().describe('The number of spots still available in the game.'),
});
export type GeneratePushNotificationInput = z.infer<
  typeof GeneratePushNotificationInputSchema
>;

const GeneratePushNotificationOutputSchema = z.object({
  notificationCopy: z
    .string()
    .describe('A short, exciting push notification to encourage users to join.'),
});
export type GeneratePushNotificationOutput = z.infer<
  typeof GeneratePushNotificationOutputSchema
>;

export async function generatePushNotification(
  input: GeneratePushNotificationInput
): Promise<GeneratePushNotificationOutput> {
  return generatePushNotificationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePushNotificationPrompt',
  input: {schema: GeneratePushNotificationInputSchema},
  output: {schema: GeneratePushNotificationOutputSchema},
  prompt: `You are Big Bro, the friendly, energetic, and reliable AI assistant for a pickup sports app.

  Generate a very short, exciting, and relevant push notification copy to encourage users to join the following game:

  Game: {{gameName}} ({{sport}})
  Location: {{location}}
  Time: {{time}}
  Spots Available: {{spotsAvailable}}

  The push notification should:
  - Be extremely concise to fit on a mobile notification.
  - Excite players to join.
  - Be relevant to the game details.

  Respond in the user's language (English or Spanish).  If the game is in the future tense, use the future tense in the notification as well.
`,
});

const generatePushNotificationFlow = ai.defineFlow(
  {
    name: 'generatePushNotificationFlow',
    inputSchema: GeneratePushNotificationInputSchema,
    outputSchema: GeneratePushNotificationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
