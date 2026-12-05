import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ALL_CATEGORIES, CategoryName } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { ProductCard } from './ProductCard';

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating-desc';

export const DiscoverView: React.FC = () => {
  const { discoverCategory, setDiscoverCategory, compareIds, navigate } = useStore();

  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [minRating, setMinRating] = useState<string>('0');
  const [selectedFeature, setSelectedFeature] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach((p) => {
      if (
        (discoverCategory === 'All' || p.category === discoverCategory) &&
        p.brand
      ) {
        set.add(p.brand);
      }
    });
    return Array.from(set).sort();
  }, [discoverCategory]);

  const availableFeatures = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach((p) => {
      if (discoverCategory === 'All' || p.category === discoverCategory) {
        p.features.forEach((f) => set.add(f));
      }
    });
    return Array.from(set).sort();
  }, [discoverCategory]);

  const filteredProducts = useMemo(() => {
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;
    const ratingFloor = Number(minRating) || 0;

    const list = PRODUCTS.filter((p) => {
      if (discoverCategory !== 'All' && p.category !== discoverCategory) return false;
      if (p.demonstrationPrice < min) return false;
      if (p.demonstrationPrice > max) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (ratingFloor > 0 && (p.rating === undefined || p.rating < ratingFloor)) return false;
      if (selectedFeature !== 'All' && !p.features.includes(selectedFeature)) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.demonstrationPrice - b.demonstrationPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.demonstrationPrice - a.demonstrationPrice);
    }
    if (sortBy === 'rating-desc') {
      return [...list].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
    }
    return list;
  }, [discoverCategory, minPrice, maxPrice, selectedBrand, minRating, selectedFeature, sortBy]);

  const resetFilters = () => {
    setDiscoverCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setSelectedBrand('All');
    setMinRating('0');
    setSelectedFeature('All');
    setSortBy('relevance');
  };

  const hasActiveFilters =
    discoverCategory !== 'All' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    selectedBrand !== 'All' ||
    minRating !== '0' ||
    selectedFeature !== 'All';

  const filterControls = (
    <div className="space-y-5">
      <div>
        <label htmlFor="filter-category" className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
          Category
        </label>
        <select
          id="filter-category"
          value={discoverCategory}
          onChange={(e) => {
            setDiscoverCategory(e.target.value as CategoryName | 'All');
            setSelectedBrand('All');
            setSelectedFeature('All');
          }}
          className="w-full px-3 py-2 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
        >
          <option value="All">All 11 Categories</option>
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
          Price Range (₦)
        </p>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            step={5000}
            aria-label="Minimum price in Naira"
            placeholder="Min ₦"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full px-2.5 py-2 text-sm font-mono bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
          />
          <input
            type="number"
            min={0}
            step={5000}
            aria-label="Maximum price in Naira"
            placeholder="Max ₦"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full px-2.5 py-2 text-sm font-mono bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="filter-brand" className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
          Brand (Where Supplied)
        </label>
        <select
          id="filter-brand"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
        >
          <option value="All">All brands</option>
          {availableBrands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-rating" className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
          Minimum Rating (Where Supplied)
        </label>
        <select
          id="filter-rating"
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
        >
          <option value="0">Any rating (including unrated)</option>
          <option value="4.0">4.0 stars & up</option>
          <option value="4.5">4.5 stars & up</option>
          <option value="4.7">4.7 stars & up</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-feature" className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
          Product Feature
        </label>
        <select
          id="filter-feature"
          value={selectedFeature}
          onChange={(e) => setSelectedFeature(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
        >
          <option value="All">All features</option>
          {availableFeatures.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-2 text-xs font-semibold text-[#F68B1E] border border-[#F68B1E]/40 hover:bg-[#FFF9F2] rounded-lg cursor-pointer"
        >
          Reset all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-black/[0.08]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E] mb-1">
            Demonstration Catalogue
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            {discoverCategory === 'All' ? 'Discover Products' : discoverCategory}
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Compare specifications, filter by Naira budget, and add items straight to your shopping plan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F5F5F5] text-[#222222] text-xs font-semibold rounded-lg cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-products" className="text-xs text-[#777777] whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-2 text-xs font-medium bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating (Where Available)</option>
            </select>
          </div>

          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => navigate('compare')}
              className="px-3.5 py-2 bg-[#222222] text-white text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap"
            >
              Compare ({compareIds.length})
            </button>
          )}
        </div>
      </div>

      {/* Category Quick Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setDiscoverCategory('All')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            discoverCategory === 'All'
              ? 'bg-[#222222] text-white'
              : 'bg-[#F5F5F5] text-[#222222] hover:bg-black/10'
          }`}
        >
          All Categories
        </button>
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setDiscoverCategory(cat)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              discoverCategory === cat
                ? 'bg-[#F68B1E] text-white'
                : 'bg-[#F5F5F5] text-[#222222] hover:bg-black/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Mobile Collapsible Filters */}
      {mobileFiltersOpen && (
        <div className="lg:hidden bg-white border border-black/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-display text-sm font-bold text-[#222222]">Filter Products</span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="text-[#777777] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {filterControls}
        </div>
      )}

      {/* Main Layout: Sidebar Filters + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white border border-black/[0.08] rounded-xl p-5 sticky top-24">
          <h2 className="font-display text-sm font-bold text-[#222222] mb-4">
            Refine Results
          </h2>
          {filterControls}
        </aside>

        <div className="lg:col-span-9 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#777777]">
            <span className="tabular-nums">
              Showing <strong className="text-[#222222]">{filteredProducts.length}</strong>{' '}
              demonstration {filteredProducts.length === 1 ? 'product' : 'products'}
              {minPrice ? ` · Min ${formatNaira(Number(minPrice))}` : ''}
              {maxPrice ? ` · Max ${formatNaira(Number(maxPrice))}` : ''}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#F5F5F5] rounded-xl p-10 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#222222]">
                No products match your current filters
              </p>
              <p className="text-sm text-[#777777] max-w-md mx-auto">
                Adjust your Naira price range, clear the brand filter, or browse all categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#F68B1E] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
