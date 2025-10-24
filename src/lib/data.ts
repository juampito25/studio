import type { Property } from '@/types';

export const properties: Property[] = [
  {
    id: '1',
    name: 'Cabo Polonio',
    location: 'Rocha',
    rating: 4.9,
    bedrooms: 1,
    bathrooms: 1,
    longDescription:
      'Un pueblo sin carreteras, sin alumbrado público y casi sin electricidad. Cabo Polonio es una experiencia rústica y desconectada del mundo, famosa por su faro, sus dunas gigantes y la colonia de lobos marinos más grande del país. Se accede únicamente en camiones 4x4 autorizados que atraviesan el desierto.',
    amenities: ['Naturaleza', 'Playa', 'Aventura'],
    images: ['prop1-1', 'prop1-2', 'prop1-4', 'prop1-5', 'prop1-new-1', 'prop1-new-2', 'prop1-new-3', 'prop1-new-4', 'prop1-new-5'],
    type: 'Pueblo',
    travelTips: 'Lleva efectivo, ya que no hay cajeros automáticos. La electricidad es limitada (principalmente generadores o paneles solares), así que prepárate para desconectar. La noche estrellada aquí es inolvidable.',
  },
  {
    id: '7',
    name: 'Museo Andes 1972',
    location: 'Montevideo',
    rating: 4.8,
    bedrooms: 0,
    bathrooms: 0,
    longDescription:
      'Dedicado a la memoria de las 29 personas que fallecieron en el accidente aéreo de los Andes en 1972, este museo es un homenaje conmovedor a la resiliencia y la supervivencia humana. Narra la historia de los 16 sobrevivientes que resistieron 72 días en las montañas. Una experiencia emotiva y profundamente humana.',
    amenities: ['Historia', 'Cultura', 'Exhibición interactiva'],
    images: ['prop7-6', 'prop7-1', 'prop7-2', 'prop7-3', 'prop7-4', 'prop7-5'],
    type: 'Experiencia / Museo',
    website: 'http://www.mandes.uy/',
    instagram: 'https://www.instagram.com/museoandes1972/',
    travelTips: 'Tómate tu tiempo para leer los testimonios y ver los objetos recuperados. Es una visita intensa, así que es bueno ir sin prisa. Ubicado en la Ciudad Vieja, puedes combinarlo con un paseo por la zona.',
  },
];
