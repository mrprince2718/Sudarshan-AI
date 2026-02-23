'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating AI chatbot responses.
 *
 * - generateAIChatResponse - A function that handles sending a user message and conversation history to the AI and returning a response.
 * - AIChatResponseInput - The input type for the generateAIChatResponse function.
 * - AIChatResponseOutput - The return type for the generateAIChatResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatResponseInputSchema = z.object({
  message: z.string().describe('The current message from the user.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']), // 'user' for user messages, 'model' for AI messages
        parts: z.array(z.object({text: z.string()})), // Array of message parts, currently only text
      })
    )
    .optional()
    .describe('The conversation history between the user and the AI.'),
});
export type AIChatResponseInput = z.infer<typeof AIChatResponseInputSchema>;

const AIChatResponseOutputSchema = z.object({
  reply: z.string().describe('The AI chatbot response.'),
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
  prompt: `You are Sarvam AI, a helpful and friendly chatbot. Engage in a natural conversation with the user, taking into account the conversation history provided.
Your goal is to provide intelligent and relevant responses. Ensure your responses are concise and directly address the user's current query while maintaining context.

Conversation History:
{{#if history}}
  {{#each history}}
    {{#if (eq role "user")}}
      User: {{#each parts}}{{text}}{{/each}}
    {{else}}
      AI: {{#each parts}}{{text}}{{/each}}
    {{/if}}
  {{/each}}
{{/if}}

Current User Message: {{{message}}}

Your response (limit to 512 tokens):`,
});

const aiChatResponseFlow = ai.defineFlow(
  {
    name: 'aiChatResponseFlow',
    inputSchema: AIChatResponseInputSchema,
    outputSchema: AIChatResponseOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: aiChatResponsePrompt.name,
      input: input,
      model: 'googleai/gemini-pro',
      config: {
        maxOutputTokens: 512,
      },
    });

    if (!output) {
      throw new Error('No output received from the AI model.');
    }

    return output;
  }
);
