import { GoogleGenAI } from "@google/genai";
import { AspectRatio, MODEL_NAME } from '../constants';

export const generateBanner = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
    // Initialize the SDK here to prevent crashing on load if the API key is not yet available.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
        const response = await ai.models.generateImages({
            model: MODEL_NAME,
            prompt: `A professional, high-resolution marketing banner. ${prompt}. No text unless specified in the prompt.`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: aspectRatio,
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("Image generation failed, no images were returned.");
        }
    } catch (error) {
        console.error("Error generating banner:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate banner: ${error.message}`);
        }
        throw new Error("An unknown error occurred during image generation.");
    }
};
