import React from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import { PRODUCTS, PRODUCTS_BY_ID } from '../data/products';
import { Product } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const CompareView: React.FC = () => {
  const {
    compareIds,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    addProductToPlan,
    navigate,
  } = useStore();

  const comparedProducts: Product[] = compareIds
    .map((id) => PRODUCTS_BY_ID[id])
    .filter((p): p is Product => Boolean(p));

  // Quick presets if empty or < 2 items
  const quickComparePairs = [
    {
      label: 'Compare 2 Mattresses',
      ids: ['mat-vita-orthopedic-6x6', 'mat-hybrid-pocket-6x6'],
    },
    {
      label: 'Compare 2 Work Laptops',
      ids: ['comp-laptop-14-i5', 'comp-laptop-15-ryzen'],
    },
    {
      label: 'Compare 2 Refrigerators',
      ids: ['app-fridge-175l-silver', 'app-fridge-95l-compact'],
    },
    {
      label: 'Compare 2 Suitcases',
      ids: ['trav-suitcase-24-poly', 'trav-suitcase-20-abs'],
    },
  ];

  // Determine whether products share a spec domain (same category or overlapping spec keys)
  const specKeys = React.useMemo(() => {
    if (comparedProducts.length < 2) return [];
    const keyCounts = new Map<string, number>();
    comparedProducts.forEach((p) => {
      Object.keys(p.specifications).forEach((k) => {
        keyCounts.set(k, (keyCounts.get(k) || 0) + 1);
      });
    });
    // Only compare specifications shared by at least 2 compared products (never compare unrelated specs!)
    return Array.from(keyCounts.entries())
      .filter(([, count]) => count >= 2)
      .map(([k]) => k);
  }, [comparedProducts]);

  const lowestPriceId = React.useMemo(() => {
    if (comparedProducts.length < 2) return null;
    return comparedProducts.reduce((min, curr) =>
      curr.demonstrationPrice < min.demonstrationPrice ? curr : min
    ).id;
  }, [comparedProducts]);

  const highestRatedId = React.useMemo(() => {
    const rated = comparedProducts.filter((p) => p.rating !== undefined);
    if (rated.length < 2) return null;
    return rated.reduce((best, curr) =>
      (curr.rating ?? 0) > (best.rating ?? 0) ? curr : best
    ).id;
  }, [comparedProducts]);

  const hasDifferentCategories =
    new Set(comparedProducts.map((p) => p.category)).size > 1;

  const getAdvantages = (p: Product): string[] => {
    const adv: string[] = [];
    if (p.id === lowestPriceId) adv.push('Lowest demonstration price among compared options');
    if (p.id === highestRatedId) adv.push(`Highest supplied rating (${p.rating?.toFixed(1)})`);
    p.features.slice(0, 2).forEach((f) => adv.push(f));
    return adv;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.08]">
        <div>
          <button
            type="button"
            onClick={() => navigate('discover')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#222222] cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Discover</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            Compare Products Side by Side
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Review prices, supplied ratings, and matching specifications before adding your preferred option to a shopping plan.
          </p>
        </div>

        {comparedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs font-semibold text-red-700 hover:underline cursor-pointer self-start sm:self-auto"
          >
            Clear all ({comparedProducts.length})
          </button>
        )}
      </div>

      {comparedProducts.length === 0 ? (
        <div className="bg-[#F5F5F5] rounded-2xl p-8 space-y-6">
          <div className="max-w-xl">
            <h2 className="font-display text-lg font-bold text-[#222222]">
              Select products to compare
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Use the Compare button on any product card in Discover, or try one of these ready-made comparisons below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickComparePairs.map((pair) => (
              <button
                key={pair.label}
                type="button"
                onClick={() => {
                  pair.ids.forEach((id) => toggleCompare(id));
                }}
                className="p-4 bg-white border border-black/[0.08] hover:border-[#F68B1E] rounded-xl text-left transition-colors cursor-pointer"
              >
                <p className="font-display text-sm font-bold text-[#222222]">{pair.label}</p>
                <p className="text-xs text-[#F68B1E] mt-1 font-semibold">Load comparison →</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {hasDifferentCategories && specKeys.length === 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-amber-950">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Different product categories selected</p>
                <p className="text-xs text-amber-900 mt-0.5">
                  To avoid comparing unrelated specifications, only shared overview fields are aligned below. Individual product specs are listed separately.
                </p>
              </div>
            </div>
          )}

          {/* Side-by-Side Comparison Table */}
          <div className="overflow-x-auto bg-white border border-black/[0.08] rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-black/[0.08]">
                  <th className="p-4 w-44 align-top text-xs font-semibold uppercase tracking-wider text-[#777777] bg-[#F5F5F5]/60">
                    Product
                  </th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="p-4 align-top min-w-[210px]">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
                            {p.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCompare(p.id)}
                            aria-label={`Remove ${p.name} from comparison`}
                            className="text-[#777777] hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => navigate('product-detail', { productId: p.id })}
                          className="block w-full aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
                        >
                          <ProductVisual
                            visualKey={p.visualKey}
                            title={p.name}
                            className="w-full h-full"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => navigate('product-detail', { productId: p.id })}
                          className="text-left font-display text-sm font-bold text-[#222222] hover:text-[#F68B1E] leading-snug cursor-pointer"
                        >
                          {p.name}
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-black/[0.06] text-sm">
                {/* Price Row */}
                <tr>
                  <td className="p-4 font-medium text-[#777777] bg-[#F5F5F5]/60">
                    Demo Price
                  </td>
                  {comparedProducts.map((p) => {
                    const isLowest = p.id === lowestPriceId;
                    return (
                      <td key={p.id} className="p-4">
                        <span
                          className={`font-mono text-base font-bold tabular-nums ${
                            isLowest ? 'text-[#F68B1E]' : 'text-[#222222]'
                          }`}
                        >
                          {formatNaira(p.demonstrationPrice)}
                        </span>
                        {isLowest && (
                          <span className="block text-[11px] font-semibold text-emerald-700 mt-0.5">
                            Lowest price
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Brand Row */}
                <tr>
                  <td className="p-4 font-medium text-[#777777] bg-[#F5F5F5]/60">
                    Brand
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-[#222222]">
                      {p.brand ?? 'Not specified'}
                    </td>
                  ))}
                </tr>

                {/* Rating Row (Only where supplied) */}
                <tr>
                  <td className="p-4 font-medium text-[#777777] bg-[#F5F5F5]/60">
                    Rating (Supplied)
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-[#222222]">
                      {p.rating !== undefined ? (
                        <span className="inline-flex items-center gap-1 font-medium tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-[#F68B1E] text-[#F68B1E]" />
                          {p.rating.toFixed(1)}
                          {p.reviewCount !== undefined && (
                            <span className="text-xs text-[#777777]">({p.reviewCount})</span>
                          )}
                        </span>
                      ) : (
                        <span className="text-xs text-[#777777]">Not supplied</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Shared Specification Rows (with difference highlighting) */}
                {specKeys.map((specKey) => {
                  const values = comparedProducts.map((p) => p.specifications[specKey] ?? 'Not supplied');
                  const hasDifference = new Set(values).size > 1;
                  return (
                    <tr key={specKey} className={hasDifference ? 'bg-[#FFFDF9]' : ''}>
                      <td className="p-4 font-medium text-[#777777] bg-[#F5F5F5]/60">
                        <span>{specKey}</span>
                        {hasDifference && (
                          <span className="block text-[10px] font-semibold text-[#F68B1E] uppercase tracking-wider mt-0.5">
                            Differs
                          </span>
                        )}
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-[#222222] font-medium">
                          {p.specifications[specKey] ?? (
                            <span className="text-xs font-normal text-[#777777]">Not supplied</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}

                {/* Product Advantages based strictly on available data */}
                <tr>
                  <td className="p-4 font-medium text-[#777777] bg-[#F5F5F5]/60 align-top">
                    Key Advantages
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 align-top">
                      <ul className="space-y-1.5">
                        {getAdvantages(p).map((adv) => (
                          <li key={adv} className="flex items-start gap-1.5 text-xs text-[#222222]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F68B1E] shrink-0 mt-0.5" />
                            <span>{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Action Row */}
                <tr>
                  <td className="p-4 font-medium text-[#777777] bg-[#F5F5F5]/60">
                    Choose Preferred
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4">
                      <button
                        type="button"
                        onClick={() => addProductToPlan(p.id)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#F68B1E] hover:bg-[#E07810] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Plan</span>
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Individual Specs fallback when comparing unrelated categories */}
          {specKeys.length === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comparedProducts.map((p) => (
                <div key={p.id} className="bg-[#F5F5F5] rounded-xl p-5 space-y-2">
                  <h3 className="font-display text-sm font-bold text-[#222222]">{p.name} Specs</h3>
                  <div className="divide-y divide-black/[0.06] text-xs">
                    {Object.entries(p.specifications).map(([k, v]) => (
                      <div key={k} className="py-1.5 flex justify-between gap-4">
                        <span className="text-[#777777]">{k}</span>
                        <span className="font-medium text-[#222222] text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add another comparable item when < 4 */}
          {comparedProducts.length < 4 && (
            <div className="bg-[#F5F5F5] rounded-xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#777777] mb-3">
                Add another product to compare
              </p>
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.filter((p) => !compareIds.includes(p.id))
                  .slice(0, 6)
                  .map((candidate) => (
                    <button
                      key={candidate.id}
                      type="button"
                      onClick={() => toggleCompare(candidate.id)}
                      className="px-3 py-1.5 bg-white border border-black/10 hover:border-[#F68B1E] text-xs font-medium text-[#222222] rounded-lg cursor-pointer"
                    >
                      + {candidate.name}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
