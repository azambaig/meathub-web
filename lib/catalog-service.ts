import { apiRequest } from './api-client';
import type { CatalogResponse, Product } from '@/types/product';

export async function fetchCatalog(): Promise<Product[]> {
  const result = await apiRequest<CatalogResponse>('/products');
  return result.products.map((item) => ({
    id: item.id,
    name: item.name,
    category: categoryLabel(item.category),
    cut: item.cut,
    price: item.price_per_kg,
    image: item.image_id,
    tag: item.tag || undefined,
    stockKg: item.available_stock_kg,
    available: item.available,
    weights: item.weight_options,
    description: item.description,
  }));
}

export function categoryLabel(category: string) {
  const labels: Record<string, string> = {
    ready_to_cook: 'Ready to Cook',
    kebabs_and_marinades: 'Kebabs & Marinades',
  };
  return labels[category] || category.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}
