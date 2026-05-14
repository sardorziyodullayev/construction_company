export type ApartmentStatus = 'available' | 'reserved' | 'sold';
export type ApartmentView = 'city' | 'mountain' | 'garden' | 'panorama';

export interface Apartment {
  id: string;
  projectId: string;
  projectName: string;
  rooms: 1 | 2 | 3 | 4 | 5;
  area: number; // sqm
  floor: number;
  pricePerSqm: number;
  status: ApartmentStatus;
  view: ApartmentView;
  features: string[];
  planSeed: number;
  artSeed: number;
}

export interface ApartmentFilters {
  rooms: number[]; // [] = all
  status: ApartmentStatus[]; // [] = all
  priceMin: number;
  priceMax: number;
  areaMin: number;
  areaMax: number;
}

export type ApartmentSort = 'price-asc' | 'price-desc' | 'area-asc' | 'area-desc' | 'floor-desc';
