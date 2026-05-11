import React, { useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button, Card, LoadingSpinner } from '@mfe/ui';
import { eventBus, formatCurrency } from '@mfe/shared';
import { useProductStore } from '../features/product/store';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fetchProductById, selectedProduct: product, isLoading, error } = useProductStore();

  useEffect(() => {
    if (id) fetchProductById(id);
  }, [id, fetchProductById]);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    eventBus.emit('cart:add', {
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }, [product]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error ?? 'Product not found'}</p>
        <Button onClick={() => navigate(-1)} variant="secondary">
          Go back
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link to="." className="hover:text-primary-600 transition-colors">
          Products
        </Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-surface-secondary">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="inline-flex text-xs font-medium text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full w-fit mb-3">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold text-slate-900 mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(star => (
                <svg
                  key={star}
                  className={`w-5 h-5 ${star <= Math.round(product.rating) ? 'text-amber-400' : 'text-slate-200'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-slate-500">
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>

          <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

          {/* Stock badge */}
          <Card padding="sm" className="mb-6 bg-surface-secondary border-0">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Availability</span>
              <span
                className={`font-medium ${
                  product.stock > 5
                    ? 'text-green-600'
                    : product.stock > 0
                    ? 'text-amber-600'
                    : 'text-red-600'
                }`}
              >
                {product.stock > 5
                  ? 'In stock'
                  : product.stock > 0
                  ? `Only ${product.stock} left`
                  : 'Out of stock'}
              </span>
            </div>
          </Card>

          {/* Price + CTA */}
          <div className="mt-auto">
            <div className="text-4xl font-bold text-slate-900 mb-6">
              {formatCurrency(product.price)}
            </div>

            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                leftIcon={
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                }
              >
                Add to cart
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate(-1)}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
