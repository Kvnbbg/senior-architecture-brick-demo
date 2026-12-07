// Strict, sealed domain models – no raw strings, no any, exhaustive unions

export const PRODUCT_CATEGORIES = ['electronics', 'books', 'clothing', 'home'] as const;
export type ProductCategory = typeof PRODUCT_CATEGORIES[number];

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly priceInCents: number; // Avoid floating point
  readonly category: ProductCategory;
  readonly inStock: boolean;
  readonly tags: readonly string[];
}

export interface CartItem {
  readonly productId: string;
  readonly quantity: number;
}

export interface CartSummary {
  readonly items: readonly CartItem[];
  readonly subtotalInCents: number;
  readonly taxInCents: number;
  readonly totalInCents: number;
}

// Discriminated union for selector states – classic senior pattern
export type SelectorState =
  | { readonly status: 'idle' }
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly products: readonly Product[] }
  | { readonly status: 'error'; readonly message: string };

export type SortKey = 'name' | 'price' | 'category';
export type SortDirection = 'asc' | 'desc';

export interface ProductFilters {
  readonly category?: ProductCategory;
  readonly inStockOnly: boolean;
  readonly maxPriceInCents?: number;
  readonly search?: string;
}
