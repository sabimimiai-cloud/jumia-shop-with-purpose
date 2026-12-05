import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  BookmarkCheck,
  CheckCircle2,
  GitCompareArrows,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS, PRODUCTS_BY_ID } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatNaira, formatShortDate } from '../utils/formatters';
import {
  calculatePlanMetrics,
  getReplacementAlternatives,
} from '../utils/planEngine';
import { ProductVisual } from './ProductVisual';

export const PlanWorkspace: React.FC = () => {
  const {
    activePlan,
    navigate,
    updatePlan,
    savePlanStatus,
    removeProductFromPlan,
    updatePlanItemQty,
    replacePlanProduct,
    addProductToPlan,
    addToCart,
    toggleCompare,
    compareIds,
    showToast,
  } = useStore();

  const [editingBudget, setEditingBudget] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState<string>('');
  const [replacingProductId, setReplacingProductId] = useState<string | null>(null);
  const [showAddPicker, setShowAddPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const pickerProducts = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q))
    );
  }, [pickerSearch]);

  if (!activePlan) {
    return (
      <div className="max-w-2xl mx-auto bg-[#F5F5F5] rounded-2xl p-8 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#222222]">
          No active shopping plan selected
        </h1>
        <p className="text-sm text-[#777777]">
          Start a mission or open one of your saved plans to track your Naira spending.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('builder')}
            className="px-5 py-2.5 bg-[#F68B1E] text-white text-sm font-semibold rounded-lg cursor-pointer"
          >
            Build a Shopping Plan
          </button>
          <button
            type="button"
            onClick={() => navigate('my-plans')}
            className="px-5 py-2.5 bg-white border border-black/15 text-[#222222] text-sm font-semibold rounded-lg cursor-pointer"
          >
            View My Plans
          </button>
        </div>
      </div>
    );
  }

  const metrics = calculatePlanMetrics(activePlan);
  const replacementOptions = replacingProductId
    ? getReplacementAlternatives(replacingProductId)
    : [];

  const handleSaveBudgetEdit = () => {
    const parsed = Number(budgetDraft);
    if (Number.isFinite(parsed) && parsed >= 1000) {
      updatePlan(activePlan.id, (prev) => ({ ...prev, budget: parsed }));
      showToast('Budget updated');
    }
    setEditingBudget(false);
  };

  const handleSendAllToCart = () => {
    if (activePlan.items.length === 0) return;
    activePlan.items.forEach((item) => addToCart(item.productId, item.quantity));
    showToast('All plan items added to Cart');
  };

  return (
    <div className="space-y-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
        <div>
          <button
            type="button"
            onClick={() => navigate('my-plans')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#222222] cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>My Plans</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              aria-label="Shopping plan title"
              value={activePlan.title}
              onChange={(e) =>
                updatePlan(activePlan.id, (prev) => ({ ...prev, title: e.target.value }))
              }
              className="font-display text-2xl sm:text-3xl font-bold text-[#222222] bg-transparent border-b border-transparent focus:border-[#F68B1E] outline-none min-w-[220px]"
            />
          </div>

          <p className="text-xs text-[#777777] mt-1">
            Mission: <span className="font-medium text-[#222222]">{activePlan.missionLabel}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            Status: <span className="font-semibold uppercase text-[#F68B1E]">{activePlan.status}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            Updated {formatShortDate(activePlan.updatedAt)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => savePlanStatus(activePlan.id, 'saved')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F68B1E] hover:bg-[#E07810] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>Save Plan</span>
          </button>

          <button
            type="button"
            onClick={() => savePlanStatus(activePlan.id, 'completed')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#222222] hover:bg-black text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4 text-[#F68B1E]" />
            <span>Mark Completed</span>
          </button>
        </div>
      </div>

      {/* Main Split: Plan Items Left + Live Budget Tracker Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Selected Items List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#222222]">
              Selected Products ({metrics.itemCount} {metrics.itemCount === 1 ? 'unit' : 'units'})
            </h2>
            <button
              type="button"
              onClick={() => setShowAddPicker((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#F5F5F5] hover:bg-[#F68B1E] hover:text-white text-[#222222] rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>
          </div>

          {showAddPicker && (
            <div className="bg-[#F5F5F5] border border-black/10 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#222222]">
                  Add another demonstration product to this plan
                </p>
                <button
                  type="button"
                  onClick={() => setShowAddPicker(false)}
                  className="text-[#777777] hover:text-[#222222] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="search"
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                placeholder="Filter products by name, category, or brand..."
                className="w-full px-3 py-2 text-sm bg-white border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
              />
              <div className="max-h-60 overflow-y-auto divide-y divide-black/[0.06] bg-white rounded-lg border border-black/[0.08]">
                {pickerProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#222222] truncate">{p.name}</p>
                      <p className="text-xs text-[#777777]">
                        {p.category} ·{' '}
                        <span className="font-mono font-semibold text-[#222222] tabular-nums">
                          {formatNaira(p.demonstrationPrice)}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addProductToPlan(p.id, activePlan.id)}
                      className="px-3 py-1.5 bg-[#F68B1E] text-white text-xs font-semibold rounded-md shrink-0 cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePlan.items.length === 0 ? (
            <div className="bg-[#F5F5F5] rounded-xl p-8 text-center space-y-3">
              <p className="font-display text-base font-semibold text-[#222222]">
                Your shopping plan has no items yet
              </p>
              <p className="text-sm text-[#777777]">
                Add items using the button above or browse Product Discovery.
              </p>
              <button
                type="button"
                onClick={() => navigate('discover')}
                className="px-4 py-2 bg-[#F68B1E] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {activePlan.items.map((item) => {
                const product = PRODUCTS_BY_ID[item.productId];
                if (!product) return null;
                const lineSubtotal = product.demonstrationPrice * item.quantity;
                const isCompared = compareIds.includes(product.id);

                return (
                  <div
                    key={product.id}
                    className="bg-white border border-black/[0.08] rounded-xl p-4 flex flex-col sm:flex-row gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('product-detail', { productId: product.id })}
                      className="w-full sm:w-28 aspect-[4/3] rounded-lg overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ProductVisual
                        visualKey={product.visualKey}
                        title={product.name}
                        className="w-full h-full"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
                            {product.category}
                            {item.priorityLabel ? ` · Priority: ${item.priorityLabel}` : ''}
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate('product-detail', { productId: product.id })}
                            className="text-left font-display text-base font-bold text-[#222222] hover:text-[#F68B1E] mt-0.5 cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <p className="text-xs text-[#777777] mt-0.5">
                            Unit demo price:{' '}
                            <span className="font-mono font-medium text-[#222222] tabular-nums">
                              {formatNaira(product.demonstrationPrice)}
                            </span>
                          </p>
                        </div>

                        <p className="font-mono text-base font-bold text-[#222222] tabular-nums shrink-0">
                          {formatNaira(lineSubtotal)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/[0.06]">
                        {/* Quantity stepper */}
                        <div className="inline-flex items-center border border-black/15 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() =>
                              updatePlanItemQty(activePlan.id, product.id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center bg-[#F5F5F5] hover:bg-black/10 text-[#222222] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center font-mono text-sm font-semibold text-[#222222] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            onClick={() =>
                              updatePlanItemQty(activePlan.id, product.id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center bg-[#F5F5F5] hover:bg-black/10 text-[#222222] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Item Actions */}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setReplacingProductId(product.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#222222] bg-[#F5F5F5] hover:bg-black/10 rounded-md cursor-pointer"
                          >
                            <ArrowLeftRight className="w-3.5 h-3.5" />
                            <span>Replace</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleCompare(product.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                              isCompared
                                ? 'bg-[#222222] text-white'
                                : 'bg-[#F5F5F5] text-[#222222] hover:bg-black/10'
                            }`}
                          >
                            <GitCompareArrows className="w-3.5 h-3.5" />
                            <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => removeProductFromPlan(activePlan.id, product.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Replace Product Drawer */}
          {replacingProductId && (
            <div className="bg-[#F5F5F5] border border-black/15 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#222222]">
                    Replace “{PRODUCTS_BY_ID[replacingProductId]?.name}”
                  </h3>
                  <p className="text-xs text-[#777777]">
                    Choose a comparable alternative from the same category or mission priority.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReplacingProductId(null)}
                  className="text-[#777777] hover:text-[#222222] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {replacementOptions.length === 0 ? (
                <p className="text-xs text-[#777777]">
                  No direct alternatives found in this category.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {replacementOptions.map((alt) => (
                    <div
                      key={alt.id}
                      className="bg-white border border-black/[0.08] rounded-lg p-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#222222] truncate">{alt.name}</p>
                        <p className="text-[11px] text-[#777777] truncate">{alt.shortAttribute}</p>
                        <p className="font-mono text-xs font-bold text-[#F68B1E] mt-1 tabular-nums">
                          {formatNaira(alt.demonstrationPrice)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          replacePlanProduct(activePlan.id, replacingProductId, alt.id);
                          setReplacingProductId(null);
                        }}
                        className="px-3 py-1.5 bg-[#222222] hover:bg-[#F68B1E] text-white text-xs font-semibold rounded-md shrink-0 cursor-pointer"
                      >
                        Use This
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Live Budget Tracker */}
        <aside className="lg:col-span-5 bg-[#F5F5F5] border border-black/[0.08] rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F68B1E]">
                Live Budget Tracker
              </p>
              <h2 className="font-display text-xl font-bold text-[#222222] mt-0.5">
                Spending Summary
              </h2>
            </div>

            {!editingBudget ? (
              <button
                type="button"
                onClick={() => {
                  setBudgetDraft(String(activePlan.budget));
                  setEditingBudget(true);
                }}
                className="text-xs font-semibold text-[#F68B1E] hover:text-[#E07810] cursor-pointer"
              >
                Edit Budget
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={1000}
                  step={5000}
                  value={budgetDraft}
                  onChange={(e) => setBudgetDraft(e.target.value)}
                  className="w-28 px-2 py-1 text-xs font-mono bg-white border border-black/20 rounded"
                />
                <button
                  type="button"
                  onClick={handleSaveBudgetEdit}
                  className="px-2.5 py-1 bg-[#F68B1E] text-white text-xs font-semibold rounded cursor-pointer"
                >
                  Save
                </button>
              </div>
            )}
          </div>

          {/* Key Budget Figures */}
          <div className="bg-white border border-black/[0.08] rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#777777]">Total Budget</span>
              <span className="font-mono font-bold text-[#222222] tabular-nums">
                {formatNaira(activePlan.budget)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-[#777777]">Total Selected Cost</span>
              <span className="font-mono font-bold text-[#222222] tabular-nums">
                {formatNaira(metrics.totalSelectedCost)}
              </span>
            </div>

            <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-sm font-semibold text-[#222222]">
                {metrics.isBudgetExceeded ? 'Over Budget By' : 'Remaining Budget'}
              </span>
              <span
                className={`font-mono text-xl font-bold tabular-nums ${
                  metrics.isBudgetExceeded ? 'text-red-600' : 'text-emerald-700'
                }`}
              >
                {metrics.isBudgetExceeded
                  ? `-${formatNaira(metrics.exceededBy)}`
                  : formatNaira(metrics.remainingBudget)}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="h-2.5 w-full bg-[#F5F5F5] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${
                    metrics.isBudgetExceeded ? 'bg-red-600' : 'bg-[#F68B1E]'
                  }`}
                  style={{ width: `${Math.min(100, metrics.utilizationPercent)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#777777] tabular-nums">
                <span>{metrics.utilizationPercent}% of budget allocated</span>
                <span>{metrics.uniqueProductCount} products</span>
              </div>
            </div>
          </div>

          {/* Explicit Budget Exceeded Warning (Icon + Text, never color alone) */}
          {metrics.isBudgetExceeded && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 flex items-start gap-2.5 text-red-900">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="font-semibold">
                  Budget exceeded by {formatNaira(metrics.exceededBy)}
                </p>
                <p className="mt-0.5 text-red-800">
                  Reduce quantities, swap a product for a lower-cost option, or increase your budget ceiling.
                </p>
              </div>
            </div>
          )}

          {/* Optional 10% Buffer Guidance (Advisory only, never auto-deducted) */}
          <div className="bg-white border border-black/[0.08] rounded-xl p-4 space-y-2">
            <label className="flex items-start justify-between gap-3 cursor-pointer">
              <div>
                <span className="text-xs font-semibold text-[#222222] block">
                  Show 10% spending buffer guidance
                </span>
                <span className="text-[11px] text-[#777777] block mt-0.5">
                  Optional cushion for unexpected price shifts. Never deducted from your budget.
                </span>
              </div>
              <input
                type="checkbox"
                checked={activePlan.includeBufferGuidance}
                onChange={(e) =>
                  updatePlan(activePlan.id, (prev) => ({
                    ...prev,
                    includeBufferGuidance: e.target.checked,
                  }))
                }
                className="mt-0.5 accent-[#F68B1E] w-4 h-4 cursor-pointer"
              />
            </label>

            {activePlan.includeBufferGuidance && (
              <div className="pt-2 border-t border-black/[0.06] text-xs space-y-1">
                <div className="flex justify-between text-[#777777]">
                  <span>Suggested 10% reserve (advisory):</span>
                  <span className="font-mono font-semibold text-[#222222] tabular-nums">
                    {formatNaira(metrics.recommendedBufferAmount)}
                  </span>
                </div>
                <div className="flex justify-between text-[#777777]">
                  <span>Headroom after 10% reserve:</span>
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      metrics.remainingWithAdvisoryBuffer < 0 ? 'text-amber-700' : 'text-[#222222]'
                    }`}
                  >
                    {formatNaira(metrics.remainingWithAdvisoryBuffer)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleSendAllToCart}
              disabled={activePlan.items.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#222222] hover:bg-black disabled:opacity-40 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 text-[#F68B1E]" />
              <span>Move Plan Items to Cart</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('discover')}
              className="w-full py-2.5 px-4 bg-white border border-black/15 hover:border-[#F68B1E] text-[#222222] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Browse More Products
            </button>
          </div>

          <p className="text-[11px] text-[#777777] leading-relaxed">
            These are illustrative demonstration prices, not actual Jumia prices. Delivery costs and taxes are excluded unless verified.
          </p>
        </aside>
      </div>
    </div>
  );
};
