import { getMissionById } from '../data/missions';
import { PRODUCTS, PRODUCTS_BY_ID } from '../data/products';
import {
  CategoryName,
  MissionId,
  PlanItem,
  PlanPreferences,
  ShoppingPlan,
} from '../types/shopping';

export interface PlanMetrics {
  itemCount: number;
  uniqueProductCount: number;
  totalSelectedCost: number;
  remainingBudget: number;
  isBudgetExceeded: boolean;
  exceededBy: number;
  utilizationPercent: number;
  recommendedBufferAmount: number;
  remainingWithAdvisoryBuffer: number;
}

export function calculatePlanMetrics(plan: ShoppingPlan): PlanMetrics {
  let itemCount = 0;
  let totalSelectedCost = 0;

  for (const item of plan.items) {
    const product = PRODUCTS_BY_ID[item.productId];
    if (!product) continue;
    const qty = Math.max(1, item.quantity);
    itemCount += qty;
    totalSelectedCost += product.demonstrationPrice * qty;
  }

  const budget = Math.max(0, plan.budget);
  const remainingBudget = budget - totalSelectedCost;
  const isBudgetExceeded = remainingBudget < 0;
  const exceededBy = isBudgetExceeded ? Math.abs(remainingBudget) : 0;
  const utilizationPercent = budget > 0 ? Math.min(100, Math.round((totalSelectedCost / budget) * 100)) : 0;
  // Advisory 10% spending buffer: guidance only, never deducted from customer's budget
  const recommendedBufferAmount = Math.round(budget * 0.1);
  const remainingWithAdvisoryBuffer = budget - recommendedBufferAmount - totalSelectedCost;

  return {
    itemCount,
    uniqueProductCount: plan.items.filter((i) => Boolean(PRODUCTS_BY_ID[i.productId])).length,
    totalSelectedCost,
    remainingBudget,
    isBudgetExceeded,
    exceededBy,
    utilizationPercent,
    recommendedBufferAmount,
    remainingWithAdvisoryBuffer,
  };
}

export interface BuilderInput {
  missionId: MissionId;
  customTitle?: string;
  customGoal?: string;
  customCategories?: CategoryName[];
  budget: number;
  priorities: string[];
  preferences: PlanPreferences;
}

export function generateShoppingPlanFromBuilder(input: BuilderInput): ShoppingPlan {
  const missionDef = input.missionId !== 'custom' ? getMissionById(input.missionId) : undefined;
  const isCustom = input.missionId === 'custom';
  const missionLabel = isCustom
    ? input.customTitle?.trim() || 'Custom Shopping Plan'
    : missionDef?.title || 'Shopping Plan';

  const now = new Date().toISOString();
  const safeBudget = Math.max(5000, input.budget || 100000);

  // Filter candidate products strictly relevant to the mission or custom categories
  let candidates = isCustom
    ? PRODUCTS.filter((p) =>
        input.customCategories && input.customCategories.length > 0
          ? input.customCategories.includes(p.category)
          : true
      )
    : PRODUCTS.filter((p) => p.missionTags.includes(input.missionId as Exclude<MissionId, 'custom'>));

  if (candidates.length === 0) {
    candidates = PRODUCTS;
  }

  // Sort candidates based on price preference and brand preference
  const sortCandidates = (list: typeof PRODUCTS) => {
    return [...list].sort((a, b) => {
      const brandMatchA =
        input.preferences.brandPreference &&
        a.brand?.toLowerCase() === input.preferences.brandPreference.toLowerCase()
          ? -1
          : 0;
      const brandMatchB =
        input.preferences.brandPreference &&
        b.brand?.toLowerCase() === input.preferences.brandPreference.toLowerCase()
          ? -1
          : 0;
      if (brandMatchA !== brandMatchB) return brandMatchA - brandMatchB;

      if (input.preferences.priceRange === 'value') {
        return a.demonstrationPrice - b.demonstrationPrice;
      }
      if (input.preferences.priceRange === 'premium') {
        return b.demonstrationPrice - a.demonstrationPrice;
      }
      // Balanced: favour mid-range or rated items
      return (b.rating ?? 4.2) - (a.rating ?? 4.2);
    });
  };

  const selectedItems: PlanItem[] = [];
  const usedIds = new Set<string>();
  let runningTotal = 0;

  const priorities = input.priorities.length > 0 ? input.priorities : ['Essential items'];
  const defaultQty = Math.max(1, Math.min(5, input.preferences.targetQuantity || 1));

  // Match one product per priority first while respecting the user's budget
  for (const priority of priorities) {
    const priorityLower = priority.toLowerCase();
    const matching = sortCandidates(
      candidates.filter((p) => {
        if (usedIds.has(p.id)) return false;
        const subMatch = p.missionSubcategories.some(
          (s) => s.toLowerCase().includes(priorityLower) || priorityLower.includes(s.toLowerCase())
        );
        const catMatch = p.category.toLowerCase().includes(priorityLower);
        const nameMatch = p.name.toLowerCase().includes(priorityLower);
        return subMatch || catMatch || nameMatch;
      })
    );

    // Pick best fit that fits within remaining budget (fallback to lowest-priced match if tight)
    const affordable = matching.find((p) => runningTotal + p.demonstrationPrice <= safeBudget);
    const chosen = affordable ?? (selectedItems.length === 0 ? matching[matching.length - 1] : undefined);

    if (chosen) {
      usedIds.add(chosen.id);
      const canAffordMulti =
        runningTotal + chosen.demonstrationPrice * defaultQty <= safeBudget ? defaultQty : 1;
      selectedItems.push({
        productId: chosen.id,
        quantity: canAffordMulti,
        priorityLabel: priority,
      });
      runningTotal += chosen.demonstrationPrice * canAffordMulti;
    }
  }

  // If fewer than 2 items matched priorities directly, add top relevant mission products within budget
  if (selectedItems.length < 2) {
    const fallbackPool = sortCandidates(candidates.filter((p) => !usedIds.has(p.id)));
    for (const p of fallbackPool) {
      if (selectedItems.length >= 4) break;
      if (runningTotal + p.demonstrationPrice <= safeBudget || selectedItems.length === 0) {
        usedIds.add(p.id);
        selectedItems.push({
          productId: p.id,
          quantity: 1,
          priorityLabel: priorities[0],
        });
        runningTotal += p.demonstrationPrice;
      }
    }
  }

  return {
    id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: isCustom ? missionLabel : `${missionLabel} Plan`,
    missionId: input.missionId,
    missionLabel,
    isCustom,
    customGoal: input.customGoal,
    budget: safeBudget,
    priorities: input.priorities,
    preferences: input.preferences,
    items: selectedItems,
    includeBufferGuidance: true,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  };
}

export function getReplacementAlternatives(productId: string): typeof PRODUCTS {
  const current = PRODUCTS_BY_ID[productId];
  if (!current) return [];
  return PRODUCTS.filter(
    (p) =>
      p.id !== productId &&
      (p.category === current.category ||
        p.missionSubcategories.some((sub) => current.missionSubcategories.includes(sub)))
  ).slice(0, 6);
}
