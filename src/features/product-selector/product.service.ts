import { Product, ProductFilters, CartItem, CartSummary, SortKey, SortDirection } from './types';

const TAX_RATE = 0.2; // 20% – configurable later via DI if needed

export function filterProducts(products: readonly Product[], filters: ProductFilters): Product[] {
  return products.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.inStockOnly && !product.inStock) return false;
    if (filters.maxPriceInCents !== undefined && product.priceInCents > filters.maxPriceInCents) return false;
    if (filters.search) {
      const term = filters.search.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(term);
      const matchesTags = product.tags.some((tag) => tag.toLowerCase().includes(term));
      if (!matchesName && !matchesTags) return false;
    }
    return true;
  });
}

export function sortProducts(
  products: readonly Product[],
  key: SortKey,
  direction: SortDirection
): Product[] {
  const sorted = [...products].sort((a, b) => {
    let comparison = 0;
    if (key === 'name') comparison = a.name.localeCompare(b.name);
    else if (key === 'price') comparison = a.priceInCents - b.priceInCents;
    else if (key === 'category') comparison = a.category.localeCompare(b.category);
    return direction === 'asc' ? comparison : -comparison;
  });
  return sorted;
}

export function calculateCartSummary(items: readonly CartItem[], products: readonly Product[]): CartSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let subtotalInCents = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || !product.inStock) continue; // Silent skip of invalid – or throw in real app
    subtotalInCents += product.priceInCents * item.quantity;
  }

  const taxInCents = Math.round(subtotalInCents * TAX_RATE);
  const totalInCents = subtotalInCents + taxInCents;

  return {
    items,
    subtotalInCents,
    taxInCents,
    totalInCents,
  };
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}
