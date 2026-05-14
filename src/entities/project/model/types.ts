export type ProjectStatus = 'completed' | 'construction' | 'announced';
export type ProjectCategory = 'residential' | 'mixed-use' | 'business' | 'villa';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  district: string;
  city: string;
  architect: string;
  floors: number;
  apartmentsTotal: number;
  apartmentsAvailable: number;
  delivery: string;
  pricePerSqmFrom: number;
  artSeed: number;
  artVariant: 'tower' | 'court' | 'skyline' | 'aerial';
  progress: number;
  highlights: string[];
  amenities: string[];
}
