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
  location: z.string().describe('Ubicación preferida para la propiedad.'),
  priceRange: z.string().describe('Rango de precios deseado para la propiedad.'),
  amenities: z.array(z.string()).describe('Lista de comodidades deseadas.'),
  propertyType: z.string().optional().describe('Opcional: Tipo de propiedad (e.g., apartamento, casa).'),
  otherPreferences: z.string().optional().describe('Opcional: Cualquier otra preferencia que el usuario pueda tener.'),
});

export type PersonalizedPropertyRecommendationsInput = z.infer<typeof PersonalizedPropertyRecommendationsInputSchema>;

const PersonalizedPropertyRecommendationsOutputSchema = z.object({
  recommendedProperties: z.array(
    z.object({
      id: z.string().describe('Identificador único de la propiedad.'),
      name: z.string().describe('Nombre de la propiedad.'),
      description: z.string().describe('Breve descripción de la propiedad.'),
      location: z.string().describe('Ubicación de la propiedad.'),
      price: z.number().describe('Precio de la propiedad.'),
      amenities: z.array(z.string()).describe('Lista de comodidades que ofrece la propiedad.'),
      photo: z.string().describe('URL de la foto de la propiedad.'),
    })
  ).describe('Lista de propiedades recomendadas según las preferencias del usuario.'),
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
  prompt: `Eres un asistente de IA que recomienda propiedades según las preferencias del usuario.

  Basándote en las siguientes preferencias, recomienda propiedades que coincidan con las necesidades del usuario. Proporciona la respuesta en formato JSON.

  Ubicación: {{{location}}}
  Rango de Precios: {{{priceRange}}}
  Comodidades: {{#each amenities}}{{{this}}}, {{/each}}
  {{#if propertyType}}
  Tipo de Propiedad: {{{propertyType}}}
  {{/if}}
  {{#if otherPreferences}}
  Otras Preferencias: {{{otherPreferences}}}
  {{/if}}

  Asegúrate de incluir el id, nombre, descripción, ubicación, precio, comodidades y URL de la foto de la propiedad en la respuesta.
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
