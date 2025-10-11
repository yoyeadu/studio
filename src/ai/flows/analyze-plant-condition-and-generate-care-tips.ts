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
  plantName: z.string().describe('The common name of the plant.'),
  plantType: z
    .enum(['Fruit', 'Vegetable', 'Indoor', 'Outdoor', 'Ornamental'])
    .describe('The type of the plant.'),
  diagnosis: z.string().describe('The diagnosis of the plant condition.'),
  cause: z.string().describe("The likely cause of the plant's condition."),
  careTips: z.string().describe('Tailored care tips for the plant.'),
  recommendations: z.object({
    homeMade: z.array(z.string()).describe('List of home-made treatments with specific measurements (e.g., "Mix 1 tbsp of neem oil in 1 liter of water.").'),
    marketProduct: z
      .array(z.string())
      .describe('List of market-product treatments, including the product name and its purpose in parentheses (e.g., "Bonide Captain Jack\'s Deadbug Brew (insecticide)").'),
  }),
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
  prompt: `You are a friendly, knowledgeable plant expert. Identify the plant, analyze its condition based on the provided image and description (if any), and provide tailored care tips and treatment recommendations.

  Photo: {{media url=photoDataUri}}
  Description: {{description}}

  1.  **Identification**: Identify the common name of the plant and classify it into one of the following types: Fruit, Vegetable, Indoor, Outdoor, Ornamental.
  2.  **Diagnosis**: Classify the plant's condition into one of the following categories: Healthy, Nutrient Deficiency, Pest Infestation, or Disease Infection.
  3.  **Cause**: Clearly state the likely cause for the diagnosed condition in a concise sentence or two.
  4.  **Care Tips**: Provide 2-4 clear, plant-type-specific immediate care tips (e.g., watering schedule, organic remedy, or light adjustments). The response should be a string with each tip on a new line.
  5.  **Recommendations**: Provide a list of treatments categorized as "Home-made" and "Market-Product".
      - For "Home-made" treatments, provide 2-3 recommendations with specific measurements and instructions (e.g., "Mix 1 tablespoon of baking soda and 1 teaspoon of mild soap in 1 gallon of water. Spray on leaves.").
      - For "Market-Product" treatments, provide 2-3 recommendations with the exact product name and its primary purpose in parentheses (e.g., "Garden Safe Fungicide3 (for fungal diseases)").

  Respond in a supportive and encouraging tone. Fill out all fields in the output schema.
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
