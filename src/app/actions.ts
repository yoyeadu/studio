
"use server";

import {
  analyzePlantConditionAndGenerateCareTips,
  type AnalyzePlantConditionAndGenerateCareTipsOutput,
} from "@/ai/flows/analyze-plant-condition-and-generate-care-tips";
import { z } from "zod";

const FormSchema = z.object({
  image: z
    .instanceof(File, { message: "An image of the plant is required." })
    .refine((file) => file.size > 0, "An image of the plant is required.")
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      `Image size must be less than 5MB.`
    ),
  description: z.string().optional(),
});

type AnalysisState = {
  data: AnalyzePlantConditionAndGenerateCareTipsOutput | null;
  error: string | null;
};

export async function analyzePlant(
  prevState: AnalysisState,
  formData: FormData
): Promise<AnalysisState> {
  const validatedFields = FormSchema.safeParse({
    image: formData.get("image"),
    description: formData.get("description"),
  });

  if (!validatedFields.success) {
    const firstError = Object.values(validatedFields.error.flatten().fieldErrors)[0]?.[0];
    return {
      data: null,
      error: firstError ?? "Invalid input.",
    };
  }

  const { image, description } = validatedFields.data;

  try {
    const buffer = await image.arrayBuffer();
    const photoDataUri = `data:${
      image.type
    };base64,${Buffer.from(buffer).toString("base64")}`;

    const result = await analyzePlantConditionAndGenerateCareTips({
      photoDataUri,
      description,
    });
    
    // Simulate a short delay to make the loading state visible
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { data: result, error: null };
  } catch (error) {
    console.error("AI analysis failed:", error);
    return {
      data: null,
      error:
        "Sorry, our AI couldn't complete the analysis. This might be a temporary issue. Please try again later.",
    };
  }
}
