'use server';

import { getPersonalizedPropertyRecommendations, PersonalizedPropertyRecommendationsInput, PersonalizedPropertyRecommendationsOutput } from '@/ai/flows/personalized-property-recommendations';

export async function runPersonalizedPropertyRecommendations(input: PersonalizedPropertyRecommendationsInput): Promise<{ success: boolean; data?: PersonalizedPropertyRecommendationsOutput, error?: string }> {
  try {
    // Add a dummy photo URL for now, as the Genkit flow might not generate real image URLs.
    // In a real application, you would fetch real properties from a database.
    const result = await getPersonalizedPropertyRecommendations(input);
    const recommendationsWithPhotos = result.recommendedProperties.map((prop, index) => ({
      ...prop,
      photo: `https://picsum.photos/seed/rec${index + 1}/400/300`,
    }));
    
    return { success: true, data: { recommendedProperties: recommendationsWithPhotos } };
  } catch (error) {
    console.error('Error getting personalized recommendations:', error);
    return { success: false, error: 'No se pudieron obtener recomendaciones. Por favor, inténtalo de nuevo más tarde.' };
  }
}
