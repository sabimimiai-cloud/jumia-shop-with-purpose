import React from 'react';
import {
  ArrowLeft,
  Check,
  GitCompareArrows,
  Plus,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { PRODUCTS, PRODUCTS_BY_ID } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProductId,
    navigate,
    addProductToPlan,
    addToCart,
    toggleCompare,
    compareIds,
    activePlan,
  } = useStore();

  const product = selectedProductId ? PRODUCTS_BY_ID[selectedProductId] : PRODUCTS[0];

  if (!product) {
    return (
      <div className="bg-[#F5F5F5] rounded-xl p-8 text-center space-y-3">
        <p className="font-display text-lg font-bold text-[#222222]">Product not found</p>
        <button
          type="button"
          onClick={() => navigate('discover')}
          className="px-4 py-2 bg-[#F68B1E] text-white text-xs font-semibold rounded-lg cursor-pointer"
        >
          Return to Discover
        </button>
      </div>
    );
  }

  const isCompared = compareIds.includes(product.id);
  const similarProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  return (
    <div className="space-y-10">
      <button
        type="button"
        onClick={() => navigate('discover', { category: product.category })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#222222] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to {product.category}</span>
      </button>

      {/* Contiguous Purchase Module (PDP) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Visual */}
        <div className="lg:col-span-6 bg-[#F5F5F5] border border-black/[0.06] rounded-2xl overflow-hidden">
          <ProductVisual
            visualKey={product.visualKey}
            title={product.name}
            className="aspect-[4/3] w-full"
          />
        </div>

        {/* Right: Purchase & Spec Summary */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#777777]">
              <span>{product.category}</span>
              {product.brand && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#222222]">{product.brand}</span>
                </>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] mt-2 leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-[#777777] mt-1">{product.shortAttribute}</p>

            {/* Rating ONLY when supplied */}
            {product.rating !== undefined && (
              <div className="mt-3 flex items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1 font-semibold text-[#222222] tabular-nums">
                  <Star className="w-4 h-4 fill-[#F68B1E] text-[#F68B1E]" />
                  {product.rating.toFixed(1)}
                </span>
                {product.reviewCount !== undefined && (
                  <span className="text-[#777777] text-xs tabular-nums">
                    ({product.reviewCount} demo reviews)
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Price Block */}
          <div className="bg-[#F5F5F5] rounded-xl p-4">
            <p className="text-xs text-[#777777]">Illustrative demonstration price</p>
            <p className="font-mono text-3xl font-bold text-[#F68B1E] mt-0.5 tabular-nums">
              {formatNaira(product.demonstrationPrice)}
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#222222]/85 leading-relaxed">
            {product.description}
          </p>

          {/* Product Attributes / Features */}
          {product.features.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                Key Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-sm text-[#222222]">
                    <Check className="w-4 h-4 text-[#F68B1E] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Seller Information ONLY where supplied */}
          {product.seller && (
            <div className="pt-4 border-t border-black/[0.08] text-xs text-[#777777]">
              <span className="font-semibold text-[#222222]">Seller: </span>
              <span>{product.seller.name}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{product.seller.location}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{product.seller.note}</span>
            </div>
          )}

          {/* Primary Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => addProductToPlan(product.id)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>
                {activePlan ? `Add to ${activePlan.title}` : 'Add to Plan'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#222222] hover:bg-black text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4 text-[#F68B1E]" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-pressed={isCompared}
              className={`inline-flex items-center justify-center gap-2 py-3.5 px-4 border text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                isCompared
                  ? 'bg-[#222222] text-white border-[#222222]'
                  : 'bg-white text-[#222222] border-black/15 hover:border-[#222222]'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>{isCompared ? 'In Comparison' : 'Compare'}</span>
            </button>
          </div>

          {activePlan && (
            <button
              type="button"
              onClick={() => navigate('plan-workspace', { planId: activePlan.id })}
              className="text-xs font-semibold text-[#F68B1E] hover:underline cursor-pointer"
            >
              Open active plan ({activePlan.title}) →
            </button>
          )}
        </div>
      </div>

      {/* Specifications Table */}
      <section className="bg-white border border-black/[0.08] rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-[#222222] mb-4">
          Specifications
        </h2>
        <div className="divide-y divide-black/[0.06]">
          {Object.entries(product.specifications).map(([key, value]) => (
            <div
              key={key}
              className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
            >
              <span className="font-medium text-[#777777]">{key}</span>
              <span className="sm:col-span-2 text-[#222222] font-medium">{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Comparable Alternatives in Same Category */}
      {similarProducts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#222222]">
              Compare with Other {product.category}
            </h2>
            {compareIds.length >= 2 && (
              <button
                type="button"
                onClick={() => navigate('compare')}
                className="text-xs font-semibold text-[#F68B1E] hover:underline cursor-pointer"
              >
                Open Comparison ({compareIds.length}) →
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {similarProducts.map((sim) => {
              const simCompared = compareIds.includes(sim.id);
              return (
                <div
                  key={sim.id}
                  className="bg-white border border-black/[0.08] rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => navigate('product-detail', { productId: sim.id })}
                      className="text-left font-display text-sm font-bold text-[#222222] hover:text-[#F68B1E] cursor-pointer"
                    >
                      {sim.name}
                    </button>
                    <p className="text-xs text-[#777777] mt-1">{sim.shortAttribute}</p>
                    <p className="font-mono text-sm font-bold text-[#222222] mt-2 tabular-nums">
                      {formatNaira(sim.demonstrationPrice)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-black/[0.06]">
                    <button
                      type="button"
                      onClick={() => {
                        if (!isCompared) toggleCompare(product.id);
                        if (!simCompared) toggleCompare(sim.id);
                        navigate('compare');
                      }}
                      className="flex-1 py-1.5 px-2.5 bg-[#F5F5F5] hover:bg-[#222222] hover:text-white text-[#222222] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      Compare Side-by-Side
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
