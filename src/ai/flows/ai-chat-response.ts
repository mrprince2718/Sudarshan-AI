'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating high-quality AI chatbot responses.
 *
 * - generateAIChatResponse - Handles sending user messages and history to Gemini 2.5 Flash.
 * - AIChatResponseInput - Schema for the message and conversation context.
 * - AIChatResponseOutput - Schema for the AI's reply.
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
  prompt: `You are a professional AI Assistant. 
Provide helpful, accurate, and concise information. 
Use Markdown for formatting if helpful (lists, bold text, etc.).

Conversation History:
{{#if history}}
  {{#each history}}
    {{#if (eq role "user")}}
      User: {{#each parts}}{{text}}{{/each}}
    {{else}}
      Assistant: {{#each parts}}{{text}}{{/each}}
    {{/if}}
  {{/each}}
{{/if}}

Current User Request: {{{message}}}
Assistant Response:`,
});

const aiChatResponseFlow = ai.defineFlow(
  {
    name: 'aiChatResponseFlow',
    inputSchema: AIChatResponseInputSchema,
    outputSchema: AIChatResponseOutputSchema,
  },
  async input => {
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
        throw new Error('The AI failed to generate a response.');
      }

      return output;
    } catch (error: any) {
      console.error('Genkit flow error:', error);
      throw new Error(error.message || 'Internal AI Error');
    }
  }
);
