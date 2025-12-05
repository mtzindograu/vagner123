export type ViewState = 'HOME' | 'PRODUCT';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'coffee' | 'hydration' | 'bar' | 'outdoor';
  colors: string[];
  features: string[];
}

export interface Review {
  id: string;
  user: string;
  image: string;
  tag: string; // e.g., #Work, #Party
  text: string;
}

export type Mood = 'corporate' | 'wellness' | 'social' | 'outdoor';