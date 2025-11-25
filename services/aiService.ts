import { GoogleGenAI } from "@google/genai";
import { DressColor, DressSize } from "../types";

// Helper to convert Blob/File to Base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Step 1: Generate Try-On Image
 * Maps to "Nano Banana Pro" requirement (gemini-3-pro-image-preview)
 */
export const generateTryOnImage = async (
  userImageBase64: string,
  dressDescription: string,
  size: DressSize
): Promise<string> => {

  // Initial check for API Key presence via platform helper
  if ((window as any).aistudio) {
    const aiStudio = (window as any).aistudio;
    try {
      if (!(await aiStudio.hasSelectedApiKey())) {
        await aiStudio.openSelectKey();
      }
    } catch (e) {
      console.warn("Failed to check/open API key dialog:", e);
    }
  }

  const generate = async (retry = false): Promise<string> => {
    // Get API key from Vite environment or AI Studio extension
    const apiKey = (import.meta as any).env?.VITE_API_KEY ||
      (import.meta as any).env?.VITE_GEMINI_API_KEY ||
      (window as any).__GOOGLE_API_KEY__;

    // Ensure we have an API Key available
    if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
      // If missing, force selection (unless we already retried)
      if ((window as any).aistudio && !retry) {
        await (window as any).aistudio.openSelectKey();
        // Small delay to allow environment variable propagation
        await new Promise(r => setTimeout(r, 1000));
        return generate(true);
      }
      throw new Error("API Key not found. Please select a paid API key to continue.");
    }

    const ai = new GoogleGenAI({ apiKey });

    // Nano Banana Pro / Gemini 3 Pro Image mapping
    const model = 'gemini-3-pro-image-preview';

    const prompt = `
      Swap the clothing of the person in this image.
      The person should be wearing ${dressDescription}.
      The fit should correspond to size ${size}.
      Maintain the person's exact facial features, skin tone, hair, pose, and the original background.
      The lighting on the dress should match the environment.
      High quality, photorealistic, fashion photography style.
    `;

    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: userImageBase64,
              },
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "3:4",
            imageSize: "1K",
          },
        },
      });

      // Extract image
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      throw new Error("No image generated in response");

    } catch (error: any) {
      console.error("Image Generation Error:", error);

      const errorStr = JSON.stringify(error);
      const isForbidden = error.status === 403 || (error.response && error.response.status === 403) || errorStr.includes('403') || errorStr.includes('PERMISSION_DENIED');
      const isInvalidKey = error.status === 400 || (error.response && error.response.status === 400) || errorStr.includes('API_KEY_INVALID') || errorStr.includes('API key not valid');
      const isEntityNotFound = errorStr.includes('Requested entity was not found');

      // Retry logic for auth issues
      if (!retry && (isForbidden || isInvalidKey || isEntityNotFound)) {
        console.log("Auth/Key error detected. Requesting new API key selection...");
        if ((window as any).aistudio) {
          await (window as any).aistudio.openSelectKey();
          await new Promise(r => setTimeout(r, 2000));
          return generate(true);
        }
      }
      throw error;
    }
  };

  return generate();
};

/**
 * Step 2: Generate Video
 * Uses Veo 3 (veo-3.1-fast-generate-preview)
 */
export const generateFashionVideo = async (
  imageBase64: string, // The generated try-on image
  dressDescription: string
): Promise<string> => {

  // Ensure we check for key existence first, similar to generateTryOnImage
  if ((window as any).aistudio) {
    const aiStudio = (window as any).aistudio;
    try {
      if (!(await aiStudio.hasSelectedApiKey())) {
        await aiStudio.openSelectKey();
      }
    } catch (e) {
      console.warn("Failed to check/open API key dialog:", e);
    }
  }

  const generateVideo = async (retry = false): Promise<string> => {
    // Get API key from Vite environment or AI Studio extension
    const apiKey = (import.meta as any).env?.VITE_API_KEY ||
      (import.meta as any).env?.VITE_GEMINI_API_KEY ||
      (window as any).__GOOGLE_API_KEY__;

    // Double check API Key availability
    if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
      if ((window as any).aistudio && !retry) {
        await (window as any).aistudio.openSelectKey();
        await new Promise(r => setTimeout(r, 1000));
        return generateVideo(true);
      }
      throw new Error("API Key not found for video generation.");
    }

    const ai = new GoogleGenAI({ apiKey });

    // Clean base64 string
    const rawBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const prompt = `
        A fashion model wearing ${dressDescription}, posing elegantly and naturally.
        The model should make subtle, realistic body movements - gentle swaying, graceful hand gestures, slight head tilts, and natural weight shifts.
        Keep the EXACT SAME BACKGROUND as the image - do not change or modify the background in any way.
        The camera should remain static - no camera movement, no zooming, no panning.
        Focus on the model's elegant poses and realistic body language.
        Soft fabric movement from gentle breeze.
        Natural, graceful, and photorealistic. 5 seconds.
      `;

    try {
      // Using Veo 3 Fast
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: {
          imageBytes: rawBase64,
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '9:16'
        }
      });

      // Poll for completion
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!videoUri) throw new Error("Video generation failed: No URI returned.");

      // IMPORTANT: Append the CURRENT valid API key to the URL so it can be fetched/played
      return `${videoUri}&key=${apiKey}`;

    } catch (error: any) {
      console.error("Video Generation Error:", error);

      const errorStr = JSON.stringify(error);
      const isForbidden = error.status === 403 || (error.response && error.response.status === 403) || errorStr.includes('403') || errorStr.includes('PERMISSION_DENIED');
      const isInvalidKey = error.status === 400 || (error.response && error.response.status === 400) || errorStr.includes('API_KEY_INVALID') || errorStr.includes('API key not valid');
      const isEntityNotFound = errorStr.includes('Requested entity was not found');

      // Retry logic specifically for video generation failure due to auth
      if (!retry && (isForbidden || isInvalidKey || isEntityNotFound)) {
        console.log("Auth/Key error during video gen. Requesting new API key selection...");
        if ((window as any).aistudio) {
          await (window as any).aistudio.openSelectKey();
          await new Promise(r => setTimeout(r, 2000));
          return generateVideo(true);
        }
      }
      throw error;
    }
  };

  return generateVideo();
};
