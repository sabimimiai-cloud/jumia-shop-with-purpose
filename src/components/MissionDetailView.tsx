import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getMissionById, MISSIONS } from '../data/missions';
import { getProductsForMission, PRODUCTS } from '../data/products';
import { ALL_CATEGORIES, CategoryName } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { MissionVisual } from './MissionVisual';
import { ProductCard } from './ProductCard';

export const MissionDetailView: React.FC = () => {
  const { selectedMissionId, navigate } = useStore();
  const mission = getMissionById(selectedMissionId) ?? MISSIONS[0];

  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [budgetCap, setBudgetCap] = useState<number>(mission.defaultBudget);
  const [budgetFilterCategory, setBudgetFilterCategory] = useState<CategoryName | 'All'>('All');

  const isBudgetMission = mission.id === 'shop-on-budget';

  const missionProducts = useMemo(() => {
    const base = isBudgetMission ? PRODUCTS : getProductsForMission(mission.id);
    return base.filter((p) => {
      if (isBudgetMission && budgetFilterCategory !== 'All' && p.category !== budgetFilterCategory) {
        return false;
      }
      if (isBudgetMission && p.demonstrationPrice > budgetCap) {
        return false;
      }
      if (selectedPriority !== 'All') {
        const lower = selectedPriority.toLowerCase();
        const matchesSub = p.missionSubcategories.some(
          (s) => s.toLowerCase().includes(lower) || lower.includes(s.toLowerCase())
        );
        const matchesCat = p.category.toLowerCase().includes(lower);
        return matchesSub || matchesCat;
      }
      return true;
    });
  }, [mission.id, isBudgetMission, budgetFilterCategory, budgetCap, selectedPriority]);

  return (
    <div className="space-y-8">
      {/* Breadcrumb Back */}
      <button
        type="button"
        onClick={() => navigate('missions')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#222222] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Shopping Missions</span>
      </button>

      {/* Mission Hero Split */}
      <section className="bg-[#F5F5F5] border border-black/[0.06] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E]">
              Shopping Mission
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#222222] mt-1.5">
              {mission.title}
            </h1>
            <p className="text-base text-[#222222]/85 mt-3 leading-relaxed">
              {mission.shortDescription}
            </p>
            <p className="text-sm text-[#777777] mt-2 leading-relaxed">
              {mission.guidanceSummary}
            </p>

            {/* Relevant Categories List (Unboxed clean layout) */}
            <div className="mt-5 pt-5 border-t border-black/[0.08]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#777777] mb-2.5">
                Relevant categories for this mission
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {mission.relevantCategories.map((cat) => (
                  <div key={cat} className="flex items-center gap-2 text-sm text-[#222222]">
                    <Check className="w-3.5 h-3.5 text-[#F68B1E] shrink-0" />
                    <span>{cat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('builder', { missionId: mission.id })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start {mission.title} Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs text-[#777777]">
              Suggested budget range: {mission.budgetPresets.map(formatNaira).join(' · ')}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[240px]">
          <MissionVisual mission={mission} className="w-full h-full min-h-[240px]" />
        </div>
      </section>

      {/* Special Interactive Controls for Shop on a Budget */}
      {isBudgetMission && (
        <section className="bg-white border border-black/[0.08] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-[#222222]">
                Set Your Spending Limit & Category
              </h2>
              <p className="text-xs text-[#777777]">
                Filter demonstration items that stay strictly within your individual item budget.
              </p>
            </div>
            <span className="font-mono text-lg font-bold text-[#F68B1E] tabular-nums">
              Limit: {formatNaira(budgetCap)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="budget-mission-limit" className="block text-xs font-medium text-[#777777] mb-1.5">
                Maximum item price (₦)
              </label>
              <input
                id="budget-mission-limit"
                type="range"
                min={15000}
                max={450000}
                step={5000}
                value={budgetCap}
                onChange={(e) => setBudgetCap(Number(e.target.value))}
                className="w-full accent-[#F68B1E] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#777777] mt-1 tabular-nums">
                <span>₦15,000</span>
                <span>₦200,000</span>
                <span>₦450,000</span>
              </div>
            </div>

            <div>
              <label htmlFor="budget-mission-category" className="block text-xs font-medium text-[#777777] mb-1.5">
                Filter by category
              </label>
              <select
                id="budget-mission-category"
                value={budgetFilterCategory}
                onChange={(e) => setBudgetFilterCategory(e.target.value as CategoryName | 'All')}
                className="w-full px-3 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
              >
                <option value="All">All Categories</option>
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      )}

      {/* Priority Filter Tabs */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#222222]">
              Recommended for {mission.title}
            </h2>
            <p className="text-sm text-[#777777]">
              Filter by priority area or add items straight to your shopping plan.
            </p>
          </div>
          <span className="text-xs font-medium text-[#777777] tabular-nums">
            Showing {missionProducts.length} {missionProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F5F5] rounded-xl mb-6">
          <button
            type="button"
            onClick={() => setSelectedPriority('All')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              selectedPriority === 'All'
                ? 'bg-white text-[#222222] shadow-sm'
                : 'text-[#777777] hover:text-[#222222]'
            }`}
          >
            All priorities
          </button>
          {mission.suggestedPriorities.map((priority) => (
            <button
              key={priority}
              type="button"
              onClick={() => setSelectedPriority(priority)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                selectedPriority === priority
                  ? 'bg-white text-[#F68B1E] shadow-sm'
                  : 'text-[#777777] hover:text-[#222222]'
              }`}
            >
              {priority}
            </button>
          ))}
        </div>

        {missionProducts.length === 0 ? (
          <div className="bg-[#F5F5F5] rounded-xl p-8 text-center">
            <p className="font-display text-base font-semibold text-[#222222]">
              No items match that specific filter combination
            </p>
            <p className="text-sm text-[#777777] mt-1">
              Try increasing your spending limit or selecting “All priorities”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedPriority('All');
                setBudgetFilterCategory('All');
                setBudgetCap(450000);
              }}
              className="mt-4 px-4 py-2 bg-[#F68B1E] text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Reset mission filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {missionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
