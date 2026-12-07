import { Product, ProductFilters, CartItem } from './types';
import { filterProducts, sortProducts, calculateCartSummary, formatPrice } from './product.service';

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro',
    priceInCents: 249900,
    category: 'electronics',
    inStock: true,
    tags: ['laptop', 'apple'],
  },
  {
    id: '2',
    name: 'Clean Code',
    priceInCents: 2999,
    category: 'books',
    inStock: true,
    tags: ['programming', 'software'],
  },
  {
    id: '3',
    name: 'T-Shirt Senior',
    priceInCents: 1999,
    category: 'clothing',
    inStock: false,
    tags: ['dev', 'humor'],
  },
];

describe('product.service', () => {
  describe('filterProducts', () => {
    it('returns all products when no filters', () => {
      const result = filterProducts(mockProducts, { inStockOnly: false });
      expect(result).toHaveLength(3);
    });

    it('filters by category', () => {
      const result = filterProducts(mockProducts, { category: 'electronics', inStockOnly: false });
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('MacBook Pro');
    });

    it('filters in stock only', () => {
      const result = filterProducts(mockProducts, { inStockOnly: true });
      expect(result).toHaveLength(2);
      expect(result.every((p) => p.inStock)).toBe(true);
    });

    it('filters by max price', () => {
      const result = filterProducts(mockProducts, { inStockOnly: false, maxPriceInCents: 5000 });
      expect(result).toHaveLength(2); // books + clothing
    });

    it('filters by search on name and tags', () => {
      const result = filterProducts(mockProducts, { inStockOnly: false, search: 'apple' });
      expect(result).toHaveLength(1);
      const byTag = filterProducts(mockProducts, { inStockOnly: false, search: 'humor' });
      expect(byTag).toHaveLength(1);
    });
  });

  describe('sortProducts', () => {
    it('sorts by name asc', () => {
      const result = sortProducts(mockProducts, 'name', 'asc');
      expect(result.map((p) => p.name)).toEqual(['Clean Code', 'MacBook Pro', 'T-Shirt Senior']);
    });

    it('sorts by price desc', () => {
      const result = sortProducts(mockProducts, 'price', 'desc');
      expect(result[0].name).toBe('MacBook Pro');
    });

    it('sorts by category', () => {
      const result = sortProducts(mockProducts, 'category', 'asc');
      expect(result.map((p) => p.category)).toEqual(['books', 'clothing', 'electronics']);
    });
  });

  describe('calculateCartSummary', () => {
    it('calculates correct totals with tax', () => {
      const items: CartItem[] = [{ productId: '1', quantity: 1 }, { productId: '2', quantity: 2 }];
      const summary = calculateCartSummary(items, mockProducts);
      expect(summary.subtotalInCents).toBe(249900 + 2999 * 2);
      expect(summary.taxInCents).toBe(Math.round(summary.subtotalInCents * 0.2));
      expect(summary.totalInCents).toBe(summary.subtotalInCents + summary.taxInCents);
    });

    it('skips out of stock and unknown products', () => {
      const items: CartItem[] = [
        { productId: '3', quantity: 1 },
        { productId: 'unknown', quantity: 5 },
      ];
      const summary = calculateCartSummary(items, mockProducts);
      expect(summary.subtotalInCents).toBe(0);
    });
  });

  describe('formatPrice', () => {
    it('formats cents to EUR', () => {
      expect(formatPrice(249900)).toContain('2'); // locale dependent but contains value
      expect(formatPrice(0)).toBe('0,00 €'); // fr-FR
    });
  });
});
