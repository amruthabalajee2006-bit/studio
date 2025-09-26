// ImproviseFirstAid Story: As a user in a wilderness emergency, I want the app to suggest improvised solutions for treating injuries or illnesses using items commonly found in a backpack or natural environment, so I can provide first aid even with limited resources.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting improvised first aid solutions using available resources.
 *
 * - `improviseFirstAid` -  The main function to generate improvised first aid suggestions.
 * - `ImproviseFirstAidInput` - The input type for the `improviseFirstAid` function.
 * - `ImproviseFirstAidOutput` - The output type for the `improviseFirstAid` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproviseFirstAidInputSchema = z.object({
  injuryType: z.string().describe('The type of injury or illness.'),
  availableResources: z.array(z.string()).describe('A list of items available in the user\'s backpack or environment.'),
  environmentDescription: z.string().describe('A description of the surrounding environment.'),
});

export type ImproviseFirstAidInput = z.infer<typeof ImproviseFirstAidInputSchema>;

const ImproviseFirstAidOutputSchema = z.object({
  improvisedSolution: z.string().describe('A detailed description of the improvised first aid solution.'),
  reasoning: z.string().describe('The reasoning behind the suggested solution.'),
});

export type ImproviseFirstAidOutput = z.infer<typeof ImproviseFirstAidOutputSchema>;

export async function improviseFirstAid(input: ImproviseFirstAidInput): Promise<ImproviseFirstAidOutput> {
  return improviseFirstAidFlow(input);
}

const improviseFirstAidPrompt = ai.definePrompt({
  name: 'improviseFirstAidPrompt',
  input: {schema: ImproviseFirstAidInputSchema},
  output: {schema: ImproviseFirstAidOutputSchema},
  prompt: `You are a wilderness first aid expert. A user is in a wilderness emergency situation and needs help.

  They have the following injury or illness: {{{injuryType}}}

  They have access to the following resources:
  {{#each availableResources}}
  - {{{this}}}
  {{/each}}

  The environment is described as: {{{environmentDescription}}}

  Based on this information, suggest an improvised first aid solution using only the available resources and the environment.
  Explain your reasoning for the suggested solution. Be as detailed and specific as possible. Explain what to do, step by step.
  If there is no reasonable action to take, explain why, and what the user should attempt instead.
  `,
});

const improviseFirstAidFlow = ai.defineFlow(
  {
    name: 'improviseFirstAidFlow',
    inputSchema: ImproviseFirstAidInputSchema,
    outputSchema: ImproviseFirstAidOutputSchema,
  },
  async input => {
    const {output} = await improviseFirstAidPrompt(input);
    return output!;
  }
);
