import React, { useMemo } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { PRODUCTS } from '../data/products';
import { ALL_CATEGORIES } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const SearchResultsView: React.FC = () => {
  const { searchQuery, setSearchQuery, navigate } = useStore();
  const q = searchQuery.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        missions: MISSIONS,
        categories: ALL_CATEGORIES,
        brands: [] as string[],
        products: PRODUCTS.slice(0, 8),
      };
    }

    const missions = MISSIONS.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q) ||
        m.relevantCategories.some((c) => c.toLowerCase().includes(q))
    );

    const categories = ALL_CATEGORIES.filter((c) => c.toLowerCase().includes(q));

    const brandSet = new Set<string>();
    PRODUCTS.forEach((p) => {
      if (p.brand && p.brand.toLowerCase().includes(q)) {
        brandSet.add(p.brand);
      }
    });

    const products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q))
    );

    return {
      missions,
      categories,
      brands: Array.from(brandSet),
      products,
    };
  }, [q]);

  const totalMatches =
    results.missions.length +
    results.categories.length +
    results.brands.length +
    results.products.length;

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-black/[0.08] space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E] mb-1">
            Global Search
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            {q ? `Results for “${searchQuery.trim()}”` : 'Search Missions, Categories & Products'}
          </h1>
        </div>

        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Try “Mattress”, “Laptop”, “Travel”, or “New Home”..."
            className="w-full pl-10 pr-4 py-3 text-sm bg-[#F5F5F5] border border-black/10 focus:border-[#F68B1E] focus:bg-white rounded-xl outline-none"
          />
        </div>
      </div>

      {q && totalMatches === 0 ? (
        <div className="bg-[#F5F5F5] rounded-2xl p-10 text-center space-y-4">
          <h2 className="font-display text-lg font-bold text-[#222222]">
            No matches found for “{searchQuery.trim()}”
          </h2>
          <p className="text-sm text-[#777777] max-w-md mx-auto">
            Try searching for a general item like Mattress, Refrigerator, Laptop, Stroller, or Suitcase—or start a Custom Mission.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 bg-white border border-black/15 text-xs font-semibold text-[#222222] rounded-lg cursor-pointer"
            >
              Clear Search
            </button>
            <button
              type="button"
              onClick={() => navigate('builder', { missionId: 'custom' })}
              className="px-4 py-2 bg-[#F68B1E] text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Create Custom Mission
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {results.missions.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#222222]">
                Shopping Missions ({results.missions.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {results.missions.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate('mission-detail', { missionId: m.id })}
                    className="p-4 bg-[#F5F5F5] hover:bg-[#FFF9F2] border border-black/[0.06] hover:border-[#F68B1E] rounded-xl text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-[#222222]">{m.title}</p>
                      <p className="text-xs text-[#777777] line-clamp-1 mt-0.5">
                        {m.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#F68B1E] shrink-0" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {(results.categories.length > 0 || results.brands.length > 0) && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#222222]">
                Categories & Brands
              </h2>
              <div className="flex flex-wrap gap-2">
                {results.categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => navigate('discover', { category: cat })}
                    className="px-3.5 py-2 bg-white border border-black/15 hover:border-[#F68B1E] text-xs font-semibold text-[#222222] rounded-lg cursor-pointer"
                  >
                    Category: {cat}
                  </button>
                ))}
                {results.brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => navigate('discover', { category: 'All' })}
                    className="px-3.5 py-2 bg-[#F5F5F5] border border-black/10 text-xs font-semibold text-[#222222] rounded-lg cursor-pointer"
                  >
                    Brand: {brand}
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.products.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#222222]">
                Products ({results.products.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {results.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
