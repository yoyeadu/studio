'use server';

/**
 * @fileOverview Analyzes a plant's condition based on an image and optional description,
 * and provides tailored care tips.
 *
 * - analyzePlantConditionAndGenerateCareTips - A function that handles the plant analysis and care tip generation process.
 * - AnalyzePlantConditionAndGenerateCareTipsInput - The input type for the analyzePlantConditionAndGenerateCareTips function.
 * - AnalyzePlantConditionAndGenerateCareTipsOutput - The return type for the analyzePlantConditionAndGenerateCareTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePlantConditionAndGenerateCareTipsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z
    .string()
    .optional()
    .describe('Optional description of the plant symptoms.'),
});
export type AnalyzePlantConditionAndGenerateCareTipsInput = z.infer<typeof AnalyzePlantConditionAndGenerateCareTipsInputSchema>;

const AnalyzePlantConditionAndGenerateCareTipsOutputSchema = z.object({
  diagnosis: z.string().describe('The diagnosis of the plant condition.'),
  careTips: z.string().describe('Tailored care tips for the plant.'),
});
export type AnalyzePlantConditionAndGenerateCareTipsOutput = z.infer<typeof AnalyzePlantConditionAndGenerateCareTipsOutputSchema>;

export async function analyzePlantConditionAndGenerateCareTips(
  input: AnalyzePlantConditionAndGenerateCareTipsInput
): Promise<AnalyzePlantConditionAndGenerateCareTipsOutput> {
  return analyzePlantConditionAndGenerateCareTipsFlow(input);
}

const analyzePlantConditionAndGenerateCareTipsPrompt = ai.definePrompt({
  name: 'analyzePlantConditionAndGenerateCareTipsPrompt',
  input: {schema: AnalyzePlantConditionAndGenerateCareTipsInputSchema},
  output: {schema: AnalyzePlantConditionAndGenerateCareTipsOutputSchema},
  prompt: `You are a friendly, knowledgeable plant expert. Analyze the plant's condition based on the provided image and description (if any), and provide tailored care tips.

  Photo: {{media url=photoDataUri}}
  Description: {{description}}

  Based on the image and description, classify the plant's condition into one of the following categories: Healthy, Nutrient Deficiency, Pest Infestation, or Disease Infection.  Then provide 2-4 clear, plant-type-specific treatment tips (e.g., watering schedule, organic remedy, or light adjustments).

  Respond in a supportive and encouraging tone.

  Diagnosis:
  Care Tips:
  `,
});

const analyzePlantConditionAndGenerateCareTipsFlow = ai.defineFlow(
  {
    name: 'analyzePlantConditionAndGenerateCareTipsFlow',
    inputSchema: AnalyzePlantConditionAndGenerateCareTipsInputSchema,
    outputSchema: AnalyzePlantConditionAndGenerateCareTipsOutputSchema,
  },
  async input => {
    const {output} = await analyzePlantConditionAndGenerateCareTipsPrompt(input);
    return output!;
  }
);
