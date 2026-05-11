import React, { useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Input, LoadingSpinner } from '@mfe/ui';
import { eventBus, formatCurrency } from '@mfe/shared';
import { useProductStore } from '../features/product/store';
import type { Product } from '@mfe/types';

const StarRating: React.FC<{ rating: number; count: number }> = ({ rating, count }) => (
  <div className="flex items-center gap-1.5">
    <div className="flex">
      {[1, 2, 3, 4, 5].map(star => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-amber-400' : 'text-slate-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <span className="text-xs text-slate-500">({count})</span>
  </div>
);

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      eventBus.emit('cart:add', {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    },
    [product]
  );

  return (
    <Link to={`${product.id}`} className="group block">
      <Card hover padding="none" className="overflow-hidden h-full flex flex-col">
        <div className="aspect-video overflow-hidden bg-surface-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
              {product.category}
            </span>
            {product.stock <= 5 && (
              <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                Only {product.stock} left
              </span>
            )}
          </div>

          <h3 className="font-semibold text-slate-900 mt-2 mb-1 group-hover:text-primary-600 transition-colors line-clamp-2">
            {product.name}
          </h3>

          <p className="text-sm text-slate-500 line-clamp-2 mb-3 flex-1">{product.description}</p>

          <StarRating rating={product.rating} count={product.reviewCount} />

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <span className="text-xl font-bold text-slate-900">{formatCurrency(product.price)}</span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              leftIcon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              }
            >
              Add to cart
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
};

const CATEGORIES = ['', 'Electronics', 'Furniture', 'Accessories'];

const ProductListPage: React.FC = () => {
  const { fetchProducts, isLoading, error, searchQuery, selectedCategory, setSearch, setCategory, getFilteredProducts } =
    useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filtered = getFilteredProducts();

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>
        <Button onClick={fetchProducts}>Retry</Button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Product Catalog</h1>
        <p className="mt-1 text-slate-500">Browse our curated selection of premium products</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1">
          <Input
            placeholder="Search products…"
            value={searchQuery}
            onChange={e => setSearch(e.target.value)}
            leftAddon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat || 'all'}
              onClick={() => setCategory(cat)}
              className={[
                'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                selectedCategory === cat
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-slate-600 border border-border hover:bg-surface-secondary',
              ].join(' ')}
            >
              {cat || 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {!isLoading && (
        <p className="text-sm text-slate-500 mb-4">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
        </p>
      )}

      {/* Grid */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-500">No products match your search.</p>
          <Button variant="ghost" className="mt-4" onClick={() => { setSearch(''); setCategory(''); }}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
