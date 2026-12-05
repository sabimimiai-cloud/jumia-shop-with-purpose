import React, { useState } from 'react';
import {
  BookmarkCheck,
  CheckCircle2,
  ClipboardList,
  Copy,
  Edit3,
  Plus,
  Trash2,
} from 'lucide-react';
import { PlanStatus } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira, formatShortDate } from '../utils/formatters';
import { calculatePlanMetrics } from '../utils/planEngine';

type PlanFilter = 'all' | PlanStatus;

export const MyPlansView: React.FC = () => {
  const {
    plans,
    navigate,
    savePlanStatus,
    duplicatePlan,
    deletePlan,
  } = useStore();

  const [statusFilter, setStatusFilter] = useState<PlanFilter>('all');

  const counts = {
    all: plans.length,
    draft: plans.filter((p) => p.status === 'draft').length,
    saved: plans.filter((p) => p.status === 'saved').length,
    completed: plans.filter((p) => p.status === 'completed').length,
  };

  const visiblePlans =
    statusFilter === 'all' ? plans : plans.filter((p) => p.status === statusFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.08]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E] mb-1">
            Organised Purchases
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            My Shopping Plans
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Open, edit, duplicate, or track spending across your draft, saved, and completed plans.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('builder')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Shopping Plan</span>
        </button>
      </div>

      {/* Status Filter Tabs */}
      {plans.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F5F5] rounded-xl w-fit">
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'draft', label: `Drafts (${counts.draft})` },
              { id: 'saved', label: `Saved (${counts.saved})` },
              { id: 'completed', label: `Completed (${counts.completed})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === tab.id
                  ? 'bg-white text-[#222222] shadow-sm'
                  : 'text-[#777777] hover:text-[#222222]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Plans List or Honest Empty State */}
      {plans.length === 0 ? (
        <div className="bg-[#F5F5F5] rounded-2xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-white border border-black/[0.08] flex items-center justify-center mx-auto">
            <ClipboardList className="w-6 h-6 text-[#F68B1E]" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#222222]">
              You haven’t created any shopping plans yet
            </h2>
            <p className="text-sm text-[#777777] mt-1 max-w-md mx-auto">
              Choose a mission like New Home or Work Setup, enter your budget in Naira, and organise everything you need in one place.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('builder')}
              className="px-5 py-2.5 bg-[#F68B1E] text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              Start Mission Builder
            </button>
            <button
              type="button"
              onClick={() => navigate('missions')}
              className="px-5 py-2.5 bg-white border border-black/15 text-[#222222] text-sm font-semibold rounded-lg cursor-pointer"
            >
              Browse Missions
            </button>
          </div>
        </div>
      ) : visiblePlans.length === 0 ? (
        <div className="bg-[#F5F5F5] rounded-xl p-8 text-center">
          <p className="font-display text-base font-semibold text-[#222222]">
            No {statusFilter} plans right now
          </p>
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className="mt-3 text-xs font-semibold text-[#F68B1E] hover:underline cursor-pointer"
          >
            View all plans
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visiblePlans.map((plan) => {
            const metrics = calculatePlanMetrics(plan);
            return (
              <article
                key={plan.id}
                className="bg-white border border-black/[0.08] rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                        <span className="text-[#F68B1E]">{plan.status}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{plan.missionLabel}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{formatShortDate(plan.updatedAt)}</span>
                      </p>
                      <h2 className="font-display text-xl font-bold text-[#222222] mt-1">
                        {plan.title}
                      </h2>
                    </div>
                  </div>

                  {/* Spending Metrics */}
                  <div className="bg-[#F5F5F5] rounded-xl p-4 space-y-2.5">
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-[#777777] block">Budget</span>
                        <span className="font-mono font-bold text-[#222222] tabular-nums">
                          {formatNaira(plan.budget)}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#777777] block">Selected Cost</span>
                        <span className="font-mono font-bold text-[#222222] tabular-nums">
                          {formatNaira(metrics.totalSelectedCost)}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#777777] block">
                          {metrics.isBudgetExceeded ? 'Over Budget' : 'Remaining'}
                        </span>
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            metrics.isBudgetExceeded ? 'text-red-600' : 'text-emerald-700'
                          }`}
                        >
                          {metrics.isBudgetExceeded
                            ? `-${formatNaira(metrics.exceededBy)}`
                            : formatNaira(metrics.remainingBudget)}
                        </span>
                      </div>
                    </div>

                    <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          metrics.isBudgetExceeded ? 'bg-red-600' : 'bg-[#F68B1E]'
                        }`}
                        style={{ width: `${Math.min(100, metrics.utilizationPercent)}%` }}
                      />
                    </div>

                    <p className="text-[11px] text-[#777777] tabular-nums">
                      {metrics.itemCount} {metrics.itemCount === 1 ? 'unit' : 'units'} across{' '}
                      {metrics.uniqueProductCount} products
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('plan-workspace', { planId: plan.id })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F68B1E] hover:bg-[#E07810] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Open & Edit</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {plan.status === 'draft' && (
                      <button
                        type="button"
                        onClick={() => savePlanStatus(plan.id, 'saved')}
                        title="Save plan"
                        className="inline-flex items-center gap-1 px-2.5 py-2 bg-[#F5F5F5] hover:bg-black/10 text-[#222222] text-xs font-medium rounded-lg cursor-pointer"
                      >
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        <span>Save</span>
                      </button>
                    )}

                    {plan.status !== 'completed' && (
                      <button
                        type="button"
                        onClick={() => savePlanStatus(plan.id, 'completed')}
                        title="Mark completed"
                        className="inline-flex items-center gap-1 px-2.5 py-2 bg-[#F5F5F5] hover:bg-black/10 text-[#222222] text-xs font-medium rounded-lg cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Complete</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => duplicatePlan(plan.id)}
                      title="Duplicate plan"
                      className="p-2 bg-[#F5F5F5] hover:bg-black/10 text-[#222222] rounded-lg cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => deletePlan(plan.id)}
                      title="Delete plan"
                      className="p-2 bg-[#F5F5F5] hover:bg-red-50 text-red-700 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
