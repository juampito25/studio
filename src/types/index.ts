
export type Property = {
  id: string;
  name: string;
  location: string;
  rating: number;
  bedrooms: number;
  bathrooms: number;
  longDescription: string;
  amenities: string[];
  images: string[];
  type: string;
  website?: string;
  instagram?: string;
  travelTips?: string;
  isSponsored?: boolean;
  createdAt: string; // ISO 8601 date string
};
