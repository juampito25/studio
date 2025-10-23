export type Property = {
  id: string;
  name: string;
  location: string;
  rating: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  longDescription: string;
  amenities: string[];
  images: string[];
  type: string;
  website?: string;
  instagram?: string;
  travelTips?: string;
};
