import React from 'react';
import { ArrowRight, ClipboardList, Plus, SlidersHorizontal } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { PRODUCTS } from '../data/products';
import { ALL_CATEGORIES } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira, formatShortDate } from '../utils/formatters';
import { calculatePlanMetrics } from '../utils/planEngine';
import { MissionVisual } from './MissionVisual';
import { ProductCard } from './ProductCard';

const FEATURED_PRODUCT_IDS = [
  'mat-vita-orthopedic-6x6',
  'app-fridge-175l-silver',
  'comp-laptop-14-i5',
  'trav-suitcase-24-poly',
];

export const HomeDashboard: React.FC = () => {
  const { navigate, plans, profile } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => FEATURED_PRODUCT_IDS.includes(p.id));

  return (
    <div className="space-y-12">
      {/* 5.1 Welcome Section */}
      <section className="bg-[#F5F5F5] border border-black/[0.06] rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E] mb-2">
              Welcome{profile.displayName && profile.displayName !== 'Shopper' ? `, ${profile.displayName}` : ''}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#222222] tracking-tight [text-wrap:balance]">
              What are you shopping for today?
            </h1>
            <p className="mt-2.5 text-base text-[#777777] leading-relaxed">
              Choose a shopping goal and let’s help you organise what you need. Let’s make your budget work harder.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('builder')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Build a Shopping Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('builder', { missionId: 'custom' })}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-black/[0.03] text-[#222222] border border-black/15 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 text-[#F68B1E]" />
              <span>Custom Mission</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5.2 Featured Shopping Missions */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#222222]">
              Shopping Missions
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Start with a purpose-built shopping mission tailored to your life event or budget.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('missions')}
            className="text-sm font-semibold text-[#F68B1E] hover:text-[#E07810] inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>All missions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MISSIONS.map((mission) => (
            <article
              key={mission.id}
              className="bg-white border border-black/[0.08] rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <MissionVisual mission={mission} className="aspect-[4/3] w-full" />
                <div className="p-5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
                    {mission.relevantCategories.slice(0, 2).join(' · ')}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#222222] mt-1">
                    {mission.title}
                  </h3>
                  <p className="text-sm text-[#777777] mt-1.5 leading-relaxed">
                    {mission.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate('mission-detail', { missionId: mission.id })}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F68B1E] hover:text-[#E07810] cursor-pointer"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('builder', { missionId: mission.id })}
                  className="text-xs font-medium text-[#222222] hover:text-[#F68B1E] cursor-pointer"
                >
                  Start plan
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5.4 Shopping Plans (Real user state or helpful empty state) */}
      <section>
        <div className="flex items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#222222]">
              Your Shopping Plans
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Keep your spending organised and adjust quantities anytime.
            </p>
          </div>
          {plans.length > 0 && (
            <button
              type="button"
              onClick={() => navigate('my-plans')}
              className="text-sm font-semibold text-[#F68B1E] hover:text-[#E07810] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Manage all ({plans.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {plans.length === 0 ? (
          <div className="bg-[#F5F5F5] border border-black/[0.06] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-white border border-black/[0.08] flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5 text-[#F68B1E]" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#222222]">
                  No shopping plans yet
                </h3>
                <p className="text-sm text-[#777777] mt-1 max-w-xl">
                  Create your first plan by choosing a mission, setting a Naira budget, and selecting what matters most to you.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('builder')}
              className="px-4 py-2.5 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Create First Plan
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {plans.slice(0, 3).map((plan) => {
              const metrics = calculatePlanMetrics(plan);
              return (
                <div
                  key={plan.id}
                  className="bg-white border border-black/[0.08] rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#777777]">
                      <span className="uppercase font-medium tracking-wider">
                        {plan.status} · {plan.missionLabel}
                      </span>
                      <span>{formatShortDate(plan.updatedAt)}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#222222] mt-1.5">
                      {plan.title}
                    </h3>
                    <div className="mt-3 flex items-baseline justify-between text-sm">
                      <span className="text-[#777777]">
                        {metrics.itemCount} {metrics.itemCount === 1 ? 'item' : 'items'}
                      </span>
                      <span className="font-mono font-semibold text-[#222222] tabular-nums">
                        {formatNaira(metrics.totalSelectedCost)} / {formatNaira(plan.budget)}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-[#F5F5F5] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          metrics.isBudgetExceeded ? 'bg-red-600' : 'bg-[#F68B1E]'
                        }`}
                        style={{ width: `${Math.min(100, metrics.utilizationPercent)}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('plan-workspace', { planId: plan.id })}
                    className="w-full py-2 px-3 text-xs font-semibold text-[#222222] bg-[#F5F5F5] hover:bg-[#F68B1E] hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    Open Plan
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 5.3 Featured Products */}
      <section>
        <div className="flex items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#222222]">
              Featured Demonstration Products
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Sample items with illustrative Naira prices to test comparison and budget planning.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('discover', { category: 'All' })}
            className="text-sm font-semibold text-[#F68B1E] hover:text-[#E07810] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>Browse catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>

      {/* 5.5 Explore Categories */}
      <section>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#222222]">
              Explore Categories
            </h2>
            <p className="text-sm text-[#777777] mt-0.5">
              Jump directly to any department in Product Discovery.
            </p>
          </div>
          <SlidersHorizontal className="w-4 h-4 text-[#777777] hidden sm:block" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {ALL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => navigate('discover', { category })}
              className="text-left px-4 py-3.5 bg-white border border-black/[0.08] hover:border-[#F68B1E] hover:bg-[#FFF9F2] rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-2 group"
            >
              <span className="text-sm font-medium text-[#222222] group-hover:text-[#F68B1E] truncate">
                {category}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#F68B1E] shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
