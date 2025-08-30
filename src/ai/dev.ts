import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-game-title.ts';
import '@/ai/flows/moderate-messages.ts';
import '@/ai/flows/generate-hashtags.ts';
import '@/ai/flows/generate-push-notification.ts';
import '@/ai/flows/suggest-group-chat-reply.ts';
import '@/ai/flows/enhance-description.ts';
