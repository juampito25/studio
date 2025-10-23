export type Property = {
  id: string;
  name: string;
  location: string;
  rating: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  longDescription: string;
  amenities: ('Wifi' | 'Parking' | 'Kitchen' | 'Pool' | 'AC' | 'TV')[];
  images: string[];
  type: 'Apartment' | 'House' | 'Chalet' | 'Villa';
  website?: string;
  instagram?: string;
  travelTips?: string;
};
