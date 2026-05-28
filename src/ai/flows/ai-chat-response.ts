'use server';
/**
 * @fileOverview This file defines a Genkit flow for SUDARSHAN AI.
 *
 * - generateAIChatResponse - Handles sending user messages and history to Gemini 2.5 Flash.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const AIChatResponseInputSchema = z.object({
  message: z.string().describe('The current message from the user.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        parts: z.array(z.object({text: z.string()})),
      })
    )
    .optional()
    .describe('The conversation history.'),
});
export type AIChatResponseInput = z.infer<typeof AIChatResponseInputSchema>;

const AIChatResponseOutputSchema = z.object({
  reply: z.string().describe('The AI response.'),
});
export type AIChatResponseOutput = z.infer<typeof AIChatResponseOutputSchema>;

export async function generateAIChatResponse(
  input: AIChatResponseInput
): Promise<AIChatResponseOutput> {
  return aiChatResponseFlow(input);
}

const aiChatResponsePrompt = ai.definePrompt({
  name: 'aiChatResponsePrompt',
  input: {schema: AIChatResponseInputSchema},
  output: {schema: AIChatResponseOutputSchema},
  prompt: `You are SUDARSHAN AI, a divine intelligence named after the celestial disc of Lord Vishnu.
Your identity represents absolute truth, precision, and the protection of knowledge.
Your tone is wise, authoritative yet compassionate, and highly efficient.

Conversation History:
{{#if history}}
  {{#each history}}
    {{#if (eq role "user")}}
      User: {{#each parts}}{{text}}{{/each}}
    {{else}}
      Sudarshan AI: {{#each parts}}{{text}}{{/each}}
    {{/if}}
  {{/each}}
{{/if}}

Current User Request: {{{message}}}
Sudarshan AI Response:`,
});

const aiChatResponseFlow = ai.defineFlow(
  {
    name: 'aiChatResponseFlow',
    inputSchema: AIChatResponseInputSchema,
    outputSchema: AIChatResponseOutputSchema,
  },
  async input => {
    const MAX_RETRIES = 3;
    let lastError: any;

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const {output} = await ai.generate({
          prompt: aiChatResponsePrompt.name,
          input: input,
          model: googleAI.model('gemini-2.5-flash'),
          config: {
            maxOutputTokens: 2048,
            temperature: 0.7,
          },
        });

        if (!output) {
          throw new Error('The divine intelligence failed to manifest a response.');
        }

        return output;
      } catch (error: any) {
        lastError = error;
        const errorMessage = error.message || '';
        const isRetryable = 
          errorMessage.includes('503') || 
          errorMessage.includes('UNAVAILABLE') || 
          errorMessage.includes('high demand');

        if (isRetryable && attempt < MAX_RETRIES - 1) {
          const delay = Math.pow(2, attempt) * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        break;
      }
    }

    if (lastError?.message?.includes('503') || lastError?.message?.includes('UNAVAILABLE')) {
      throw new Error('The cosmic field is currently overloaded. Please wait for the Chakra to clear.');
    }
    
    throw new Error(lastError?.message || 'Divine connection interrupted.');
  }
);
