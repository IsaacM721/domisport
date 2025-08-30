
'use server';

import { suggestGameTitle, type SuggestGameTitleInput, type SuggestGameTitleOutput } from '@/ai/flows/suggest-game-title';
import { suggestGroupChatReply, type SuggestGroupChatReplyInput, type SuggestGroupChatReplyOutput } from '@/ai/flows/suggest-group-chat-reply';
import { moderateMessage, type ModerateMessageInput, type ModerateMessageOutput } from '@/ai/flows/moderate-messages';
import { generatePushNotification, type GeneratePushNotificationInput, type GeneratePushNotificationOutput } from '@/ai/flows/generate-push-notification';
import { enhanceDescription, type EnhanceDescriptionInput, type EnhanceDescriptionOutput } from '@/ai/flows/enhance-description';


export async function getGameTitleSuggestion(input: SuggestGameTitleInput): Promise<SuggestGameTitleOutput> {
  return await suggestGameTitle(input);
}

export async function getGroupChatReplySuggestion(input: SuggestGroupChatReplyInput): Promise<SuggestGroupChatReplyOutput> {
  return await suggestGroupChatReply(input);
}

export async function getModeratedMessage(input: ModerateMessageInput): Promise<ModerateMessageOutput> {
  return await moderateMessage(input);
}

export async function getPushNotification(input: GeneratePushNotificationInput): Promise<GeneratePushNotificationOutput> {
  return await generatePushNotification(input);
}

export async function getEnhancedDescription(input: EnhanceDescriptionInput): Promise<EnhanceDescriptionOutput> {
    return await enhanceDescription(input);
}
