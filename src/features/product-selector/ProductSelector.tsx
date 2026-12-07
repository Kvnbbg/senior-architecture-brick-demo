import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Product, SelectorState, ProductFilters, SortKey, SortDirection } from './types';
import { filterProducts, sortProducts, formatPrice } from './product.service';

// Utility for class merging – standard in senior Tailwind codebases
function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface ProductSelectorProps {
  readonly products: readonly Product[];
  readonly state: SelectorState;
  readonly filters: ProductFilters;
  readonly sortKey: SortKey;
  readonly sortDirection: SortDirection;
  readonly onFilterChange: (filters: ProductFilters) => void;
  readonly onSortChange: (key: SortKey, direction: SortDirection) => void;
  readonly onAddToCart: (productId: string) => void;
  readonly className?: string;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  products,
  state,
  filters,
  sortKey,
  sortDirection,
  onFilterChange,
  onSortChange,
  onAddToCart,
  className,
}) => {
  const filtered = filterProducts(products, filters);
  const sorted = sortProducts(filtered, sortKey, sortDirection);

  if (state.status === 'loading') {
    return (
      <div className={cn('p-6 text-center text-gray-500', className)} role="status" aria-live="polite">
        Chargement des produits…
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className={cn('p-6 text-center text-red-600 bg-red-50 rounded-lg', className)} role="alert">
        Erreur : {state.message}
      </div>
    );
  }

  if (state.status === 'success' && sorted.length === 0) {
    return (
      <div className={cn('p-6 text-center text-gray-500', className)}>
        Aucun produit ne correspond aux filtres.
      </div>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Filters would be rendered by parent or sub-components in full impl */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((product) => (
          <article
            key={product.id}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
            <p className="mt-1 text-sm text-gray-500 capitalize">{product.category}</p>
            <p className="mt-2 text-xl font-bold text-indigo-600">{formatPrice(product.priceInCents)}</p>
            <p className={cn('mt-1 text-sm', product.inStock ? 'text-green-600' : 'text-red-500')}>
              {product.inStock ? 'En stock' : 'Rupture'}
            </p>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => onAddToCart(product.id)}
              className={cn(
                'mt-3 w-full rounded-lg px-4 py-2 text-sm font-medium transition',
                product.inStock
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              )}
            >
              Ajouter au panier
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
