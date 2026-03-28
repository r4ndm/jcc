export interface ProductSpecs {
  [key: string]: string | boolean | number;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number;
  badge: string;
  badgeType: string;
  condition: string;
  origin: string;
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  specs: ProductSpecs;
  warnings: string[];
  rating: number;
  reviewCount: number;
  bundleContents?: string[];
}

export interface CategoryMeta {
  id: string;
  label: string;
  count: number;
}

export interface CatalogMeta {
  source: string;
  version: string;
  lastUpdated: string;
  currency: string;
  disclaimer: string;
  totalItems: number;
  categories: CategoryMeta[];
}

export interface CatalogData {
  _meta: CatalogMeta;
  products: Product[];
}
