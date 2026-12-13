export type Product = {
  id: number;
  name: string;
  category: string;
  cut: string;
  price: number;
  image: string;
  tag?: string;
  stockKg: number;
  available: boolean;
  weights: string[];
  description: string;
};

export type CatalogProductResponse = {
  id: number;
  name: string;
  category: string;
  cut: string;
  price_per_kg: number;
  image_id: string;
  tag: string | null;
  available_stock_kg: number;
  available: boolean;
  weight_options: string[];
  description: string;
};

export type CatalogResponse = { products: CatalogProductResponse[] };
