import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  GitCompareArrows,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { PRODUCTS } from '../data/products';
import { ALL_CATEGORIES, AppView } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';

const DESKTOP_LINKS: { view: AppView; label: string }[] = [
  { view: 'home', label: 'Home' },
  { view: 'missions', label: 'Missions' },
  { view: 'discover', label: 'Discover' },
  { view: 'cart', label: 'Cart' },
  { view: 'my-plans', label: 'My Plans' },
  { view: 'profile', label: 'Profile' },
];

export const HeaderNav: React.FC = () => {
  const {
    activeView,
    navigate,
    returnToCover,
    cartCount,
    plans,
    compareIds,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    if (!q) return null;
    const matchedMissions = MISSIONS.filter(
      (m) => m.title.toLowerCase().includes(q) || m.shortDescription.toLowerCase().includes(q)
    ).slice(0, 3);
    const matchedCategories = ALL_CATEGORIES.filter((c) => c.toLowerCase().includes(q)).slice(0, 3);
    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q))
    ).slice(0, 4);
    return { matchedMissions, matchedCategories, matchedProducts };
  }, [localQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileSearchOpen(false);
    navigate('search', { query: localQuery.trim() });
  };

  const isNavActive = (view: AppView) => {
    if (view === 'missions' && (activeView === 'missions' || activeView === 'mission-detail' || activeView === 'builder')) {
      return true;
    }
    if (view === 'discover' && (activeView === 'discover' || activeView === 'product-detail' || activeView === 'compare')) {
      return true;
    }
    if (view === 'my-plans' && (activeView === 'my-plans' || activeView === 'plan-workspace')) {
      return true;
    }
    return activeView === view;
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-black/[0.08]">
      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between gap-8 max-w-[1180px] mx-auto px-6 h-16">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          onDoubleClick={returnToCover}
          title="Jumia — Shop With Purpose"
          className="font-display text-lg font-extrabold tracking-tight text-[#222222] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#F68B1E] transition-colors"
        >
          JUMIA <span className="text-[#F68B1E] font-semibold">Purpose</span>
        </button>

        {/* Zone 2: Concise single-line navigation */}
        <nav aria-label="Main navigation" className="flex items-center gap-6">
          {DESKTOP_LINKS.map((item) => {
            const active = isNavActive(item.view);
            const countSuffix =
              item.view === 'cart' && cartCount > 0
                ? ` (${cartCount})`
                : item.view === 'my-plans' && plans.length > 0
                ? ` (${plans.length})`
                : '';

            return (
              <button
                key={item.view}
                type="button"
                onClick={() => navigate(item.view)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-[#F68B1E]' : 'text-[#222222]/80 hover:text-[#222222]'
                }`}
              >
                {item.label}
                {countSuffix && (
                  <span className="ml-1 font-mono text-xs tabular-nums">{countSuffix}</span>
                )}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#F68B1E]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Global Search & Active Action */}
        <div className="flex items-center gap-3 shrink-0" ref={searchBoxRef}>
          <div className="relative">
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <label htmlFor="desktop-global-search" className="sr-only">
                Search products, categories, brands, or missions
              </label>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#777777] absolute left-3 pointer-events-none" />
                <input
                  id="desktop-global-search"
                  type="search"
                  value={localQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setLocalQuery(e.target.value);
                    setSearchQuery(e.target.value);
                  }}
                  placeholder="Search products or missions..."
                  className="w-56 xl:w-64 pl-9 pr-8 py-1.5 text-sm bg-[#F5F5F5] border border-transparent focus:border-[#F68B1E] focus:bg-white rounded-lg outline-none transition-colors"
                />
                {localQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setLocalQuery('');
                      setSearchQuery('');
                    }}
                    className="absolute right-2.5 text-[#777777] hover:text-[#222222] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </form>

            {/* Search Suggestions Dropdown */}
            {searchFocused && suggestions && localQuery.trim().length > 0 && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-black/10 rounded-xl shadow-lg overflow-hidden z-50">
                {suggestions.matchedMissions.length === 0 &&
                suggestions.matchedCategories.length === 0 &&
                suggestions.matchedProducts.length === 0 ? (
                  <div className="p-4 text-sm text-[#777777]">
                    No direct matches for “{localQuery}”. Press Enter for full search.
                  </div>
                ) : (
                  <div className="divide-y divide-black/[0.06] max-h-96 overflow-y-auto">
                    {suggestions.matchedMissions.length > 0 && (
                      <div className="p-2.5">
                        <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                          Missions
                        </p>
                        {suggestions.matchedMissions.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              navigate('mission-detail', { missionId: m.id });
                            }}
                            className="w-full flex items-center justify-between px-2 py-1.5 text-sm text-left hover:bg-[#F5F5F5] rounded-md cursor-pointer"
                          >
                            <span className="font-medium text-[#222222]">{m.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#F68B1E]" />
                          </button>
                        ))}
                      </div>
                    )}

                    {suggestions.matchedCategories.length > 0 && (
                      <div className="p-2.5">
                        <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                          Categories
                        </p>
                        {suggestions.matchedCategories.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              navigate('discover', { category: cat });
                            }}
                            className="w-full flex items-center justify-between px-2 py-1.5 text-sm text-left hover:bg-[#F5F5F5] rounded-md cursor-pointer"
                          >
                            <span className="text-[#222222]">{cat}</span>
                            <span className="text-xs text-[#777777]">Browse</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {suggestions.matchedProducts.length > 0 && (
                      <div className="p-2.5">
                        <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                          Products
                        </p>
                        {suggestions.matchedProducts.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              navigate('product-detail', { productId: p.id });
                            }}
                            className="w-full flex items-center justify-between gap-2 px-2 py-1.5 text-sm text-left hover:bg-[#F5F5F5] rounded-md cursor-pointer"
                          >
                            <span className="truncate text-[#222222]">{p.name}</span>
                            <span className="font-mono text-xs font-medium text-[#F68B1E] tabular-nums shrink-0">
                              {formatNaira(p.demonstrationPrice)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        navigate('search', { query: localQuery.trim() });
                      }}
                      className="w-full py-2.5 px-4 text-xs font-semibold text-[#F68B1E] hover:bg-[#F5F5F5] text-center cursor-pointer"
                    >
                      View all search results for “{localQuery.trim()}”
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => navigate('compare')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#222222] text-white rounded-lg hover:bg-black cursor-pointer whitespace-nowrap shrink-0"
            >
              <GitCompareArrows className="w-3.5 h-3.5 text-[#F68B1E]" />
              <span>Compare ({compareIds.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Tablet & Mobile Compact Header (<= 52px height to respect 15% mobile sticky cap) */}
      <div className="flex lg:hidden items-center justify-between gap-3 px-4 h-[52px]">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="font-display text-base font-extrabold tracking-tight text-[#222222] whitespace-nowrap shrink-0 cursor-pointer"
        >
          JUMIA <span className="text-[#F68B1E] font-semibold">Purpose</span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => navigate('compare')}
              aria-label={`Compare ${compareIds.length} items`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-[#222222] text-white rounded-md cursor-pointer"
            >
              <GitCompareArrows className="w-3.5 h-3.5 text-[#F68B1E]" />
              <span className="tabular-nums">{compareIds.length}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle search"
            className="w-9 h-9 flex items-center justify-center rounded-md text-[#222222] hover:bg-[#F5F5F5] cursor-pointer"
          >
            {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => navigate('cart')}
            aria-label={`Cart (${cartCount} items)`}
            className="relative w-9 h-9 flex items-center justify-center rounded-md text-[#222222] hover:bg-[#F5F5F5] cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F68B1E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="lg:hidden px-4 pb-3 border-t border-black/[0.06] bg-white">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 pt-2.5">
            <input
              type="search"
              value={localQuery}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search products, brands, or missions..."
              autoFocus
              className="flex-1 px-3 py-2 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#F68B1E] text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </header>
  );
};
