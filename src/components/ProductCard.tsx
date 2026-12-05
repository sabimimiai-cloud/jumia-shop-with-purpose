import React from 'react';
import { GitCompareArrows, Plus, Star } from 'lucide-react';
import { Product } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { navigate, addProductToPlan, toggleCompare, compareIds } = useStore();
  const isCompared = compareIds.includes(product.id);

  return (
    <article className="group bg-white border border-black/[0.08] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      {/* Studio Image Area */}
      <button
        type="button"
        onClick={() => navigate('product-detail', { productId: product.id })}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F68B1E]"
      >
        <ProductVisual
          visualKey={product.visualKey}
          title={product.name}
          className="aspect-[4/3] w-full"
        />
      </button>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Unboxed clean metadata (Zero-Pill discipline) */}
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#777777] uppercase tracking-wider truncate">
            <span className="truncate">{product.category}</span>
            {product.brand && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#222222]/80 shrink-0">{product.brand}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('product-detail', { productId: product.id })}
            className="mt-1.5 text-left block w-full cursor-pointer"
          >
            <h3 className="font-display text-[15px] font-semibold text-[#222222] leading-snug line-clamp-2 group-hover:text-[#F68B1E] transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="mt-1 text-xs text-[#777777] line-clamp-1">{product.shortAttribute}</p>

          {/* Optional Rating & Seller ONLY when supplied */}
          {(product.rating !== undefined || product.seller) && (
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#777777]">
              {product.rating !== undefined && (
                <span className="inline-flex items-center gap-1 text-[#222222] font-medium tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F68B1E] text-[#F68B1E]" />
                  {product.rating.toFixed(1)}
                  {product.reviewCount !== undefined && (
                    <span className="text-[#777777] font-normal">({product.reviewCount})</span>
                  )}
                </span>
              )}
              {product.rating !== undefined && product.seller && (
                <span aria-hidden="true">·</span>
              )}
              {product.seller && (
                <span className="truncate">{product.seller.name}</span>
              )}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-black/[0.06]">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <span className="font-mono text-base font-bold text-[#222222] tabular-nums">
              {formatNaira(product.demonstrationPrice)}
            </span>
            <span className="text-[11px] text-[#777777]">Demo price</span>
          </div>

          {compact ? (
            <button
              type="button"
              onClick={() => navigate('product-detail', { productId: product.id })}
              className="w-full py-2 px-3 text-xs font-semibold text-[#222222] bg-[#F5F5F5] hover:bg-[#F68B1E] hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              View Product
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => addProductToPlan(product.id)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-[#F68B1E] hover:bg-[#E07810] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Plan</span>
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                aria-pressed={isCompared}
                title={isCompared ? 'Remove from comparison' : 'Compare product'}
                className={`p-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  isCompared
                    ? 'bg-[#222222] text-white border-[#222222]'
                    : 'bg-white text-[#222222] border-black/15 hover:border-[#222222]'
                }`}
              >
                <GitCompareArrows className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('product-detail', { productId: product.id })}
                className="py-2 px-2.5 text-xs font-medium text-[#222222] bg-[#F5F5F5] hover:bg-black/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Details
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
