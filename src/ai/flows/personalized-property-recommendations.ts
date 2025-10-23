'use server';

/**
 * @fileOverview Provides personalized property recommendations based on user preferences.
 *
 * - getPersonalizedPropertyRecommendations - A function that takes user preferences as input and returns a list of recommended properties.
 * - PersonalizedPropertyRecommendationsInput - The input type for the getPersonalizedPropertyRecommendations function.
 * - PersonalizedPropertyRecommendationsOutput - The return type for the getPersonalizedPropertyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPropertyRecommendationsInputSchema = z.object({
  location: z.string().describe('Preferred location for the property.'),
  priceRange: z.string().describe('Desired price range for the property.'),
  amenities: z.array(z.string()).describe('List of desired amenities.'),
  propertyType: z.string().optional().describe('Optional: Type of property (e.g., apartment, house).'),
  otherPreferences: z.string().optional().describe('Optional: Any other preferences the user might have.'),
});

export type PersonalizedPropertyRecommendationsInput = z.infer<typeof PersonalizedPropertyRecommendationsInputSchema>;

const PersonalizedPropertyRecommendationsOutputSchema = z.object({
  recommendedProperties: z.array(
    z.object({
      id: z.string().describe('Unique identifier for the property.'),
      name: z.string().describe('Name of the property.'),
      description: z.string().describe('Brief description of the property.'),
      location: z.string().describe('Location of the property.'),
      price: z.number().describe('Price of the property.'),
      amenities: z.array(z.string()).describe('List of amenities offered by the property.'),
      photo: z.string().describe('URL of the property photo.'),
    })
  ).describe('List of properties recommended based on user preferences.'),
});

export type PersonalizedPropertyRecommendationsOutput = z.infer<typeof PersonalizedPropertyRecommendationsOutputSchema>;

export async function getPersonalizedPropertyRecommendations(
  input: PersonalizedPropertyRecommendationsInput
): Promise<PersonalizedPropertyRecommendationsOutput> {
  return personalizedPropertyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPropertyRecommendationsPrompt',
  input: {schema: PersonalizedPropertyRecommendationsInputSchema},
  output: {schema: PersonalizedPropertyRecommendationsOutputSchema},
  prompt: `You are an AI assistant that recommends properties based on user preferences.

  Based on the following preferences, recommend properties that match the user's needs. Provide the response in JSON format.

  Location: {{{location}}}
  Price Range: {{{priceRange}}}
  Amenities: {{#each amenities}}{{{this}}}, {{/each}}
  {{#if propertyType}}
  Property Type: {{{propertyType}}}
  {{/if}}
  {{#if otherPreferences}}
  Other Preferences: {{{otherPreferences}}}
  {{/if}}

  Make sure to include property id, name, description, location, price, amenities and photo URL in the response.
  `,
});

const personalizedPropertyRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedPropertyRecommendationsFlow',
    inputSchema: PersonalizedPropertyRecommendationsInputSchema,
    outputSchema: PersonalizedPropertyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
