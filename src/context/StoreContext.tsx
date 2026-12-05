import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS_BY_ID } from '../data/products';
import {
  AppView,
  CartItem,
  CategoryName,
  MissionId,
  PlanStatus,
  ShoppingPlan,
  UserProfile,
} from '../types/shopping';

const STORAGE_KEYS = {
  plans: 'jumia_purpose_plans_v1',
  cart: 'jumia_purpose_cart_v1',
  profile: 'jumia_purpose_profile_v1',
  compare: 'jumia_purpose_compare_v1',
  activePlanId: 'jumia_purpose_active_plan_v1',
  entered: 'jumia_purpose_entered_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  displayName: 'Shopper',
  defaultBudget: 250000,
  showBufferGuidance: true,
  preferredCategories: ['Home and Furniture', 'Computing', 'Appliances'],
  pricePreference: 'balanced',
};

interface StoreContextValue {
  hasEnteredApp: boolean;
  enterApp: () => void;
  returnToCover: () => void;

  activeView: AppView;
  navigate: (view: AppView, options?: NavigateOptions) => void;

  selectedMissionId: MissionId;
  selectedProductId: string | null;
  discoverCategory: CategoryName | 'All';
  setDiscoverCategory: (cat: CategoryName | 'All') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  plans: ShoppingPlan[];
  activePlanId: string | null;
  activePlan: ShoppingPlan | null;
  setActivePlanId: (id: string | null) => void;
  createOrActivatePlan: (plan: ShoppingPlan) => void;
  updatePlan: (planId: string, updater: (prev: ShoppingPlan) => ShoppingPlan) => void;
  savePlanStatus: (planId: string, status: PlanStatus) => void;
  duplicatePlan: (planId: string) => void;
  deletePlan: (planId: string) => void;
  addProductToPlan: (productId: string, targetPlanId?: string) => void;
  removeProductFromPlan: (planId: string, productId: string) => void;
  updatePlanItemQty: (planId: string, productId: string, qty: number) => void;
  replacePlanProduct: (planId: string, oldProductId: string, newProductId: string) => void;

  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  compareIds: string[];
  toggleCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;

  profile: UserProfile;
  updateProfile: (updater: (prev: UserProfile) => UserProfile) => void;
  resetLocalDemoData: () => void;

  toast: string | null;
  showToast: (msg: string) => void;
}

export interface NavigateOptions {
  missionId?: MissionId;
  productId?: string;
  category?: CategoryName | 'All';
  planId?: string;
  query?: string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasEnteredApp, setHasEnteredApp] = useState<boolean>(() =>
    safeReadJSON<boolean>(STORAGE_KEYS.entered, false)
  );
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedMissionId, setSelectedMissionId] = useState<MissionId>('new-home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [discoverCategory, setDiscoverCategory] = useState<CategoryName | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Plans start strictly empty — no fabricated user history
  const [plans, setPlans] = useState<ShoppingPlan[]>(() =>
    safeReadJSON<ShoppingPlan[]>(STORAGE_KEYS.plans, [])
  );
  const [activePlanId, setActivePlanId] = useState<string | null>(() =>
    safeReadJSON<string | null>(STORAGE_KEYS.activePlanId, null)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadJSON<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    safeReadJSON<string[]>(STORAGE_KEYS.compare, [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    safeReadJSON<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.entered, JSON.stringify(hasEnteredApp));
    } catch {
      // Ignore storage errors
    }
  }, [hasEnteredApp]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(plans));
    } catch {
      // Ignore storage errors
    }
  }, [plans]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.activePlanId, JSON.stringify(activePlanId));
    } catch {
      // Ignore storage errors
    }
  }, [activePlanId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // Ignore storage errors
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const enterApp = () => {
    setHasEnteredApp(true);
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToCover = () => {
    setHasEnteredApp(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (view: AppView, options?: NavigateOptions) => {
    if (options?.missionId) setSelectedMissionId(options.missionId);
    if (options?.productId) setSelectedProductId(options.productId);
    if (options?.category !== undefined) setDiscoverCategory(options.category);
    if (options?.planId) setActivePlanId(options.planId);
    if (options?.query !== undefined) setSearchQuery(options.query);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePlan = plans.find((p) => p.id === activePlanId) ?? plans[0] ?? null;

  const createOrActivatePlan = (plan: ShoppingPlan) => {
    setPlans((prev) => [plan, ...prev]);
    setActivePlanId(plan.id);
  };

  const updatePlan = (planId: string, updater: (prev: ShoppingPlan) => ShoppingPlan) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === planId ? { ...updater(p), updatedAt: new Date().toISOString() } : p
      )
    );
  };

  const savePlanStatus = (planId: string, status: PlanStatus) => {
    updatePlan(planId, (p) => ({ ...p, status }));
    const label = status === 'saved' ? 'Plan saved to My Plans' : status === 'completed' ? 'Plan marked as completed' : 'Plan moved to drafts';
    showToast(label);
  };

  const duplicatePlan = (planId: string) => {
    const source = plans.find((p) => p.id === planId);
    if (!source) return;
    const now = new Date().toISOString();
    const copy: ShoppingPlan = {
      ...source,
      id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: `${source.title} (Copy)`,
      status: 'draft',
      createdAt: now,
      updatedAt: now,
    };
    setPlans((prev) => [copy, ...prev]);
    setActivePlanId(copy.id);
    showToast('Shopping plan duplicated');
  };

  const deletePlan = (planId: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== planId));
    if (activePlanId === planId) {
      setActivePlanId(null);
    }
    showToast('Shopping plan deleted');
  };

  const addProductToPlan = (productId: string, targetPlanId?: string) => {
    const product = PRODUCTS_BY_ID[productId];
    if (!product) return;

    const chosenPlan =
      (targetPlanId ? plans.find((p) => p.id === targetPlanId) : activePlan) ?? null;

    if (!chosenPlan) {
      const now = new Date().toISOString();
      const newDraft: ShoppingPlan = {
        id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: 'Quick Shopping Plan',
        missionId: 'shop-on-budget',
        missionLabel: 'Custom Selection',
        isCustom: true,
        budget: profile.defaultBudget || 250000,
        priorities: [product.category],
        preferences: {
          priceRange: profile.pricePreference,
          importantFeatures: [],
          brandPreference: '',
          targetQuantity: 1,
          notes: '',
        },
        items: [{ productId, quantity: 1 }],
        includeBufferGuidance: profile.showBufferGuidance,
        status: 'draft',
        createdAt: now,
        updatedAt: now,
      };
      setPlans((prev) => [newDraft, ...prev]);
      setActivePlanId(newDraft.id);
      showToast(`Started a new plan with ${product.name}`);
      return;
    }

    updatePlan(chosenPlan.id, (prev) => {
      const existing = prev.items.find((i) => i.productId === productId);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        ...prev,
        items: [...prev.items, { productId, quantity: 1 }],
      };
    });
    setActivePlanId(chosenPlan.id);
    showToast(`Added "${product.name}" to ${chosenPlan.title}`);
  };

  const removeProductFromPlan = (planId: string, productId: string) => {
    updatePlan(planId, (prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.productId !== productId),
    }));
    showToast('Item removed from plan');
  };

  const updatePlanItemQty = (planId: string, productId: string, qty: number) => {
    if (qty <= 0) {
      removeProductFromPlan(planId, productId);
      return;
    }
    updatePlan(planId, (prev) => ({
      ...prev,
      items: prev.items.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i)),
    }));
  };

  const replacePlanProduct = (planId: string, oldProductId: string, newProductId: string) => {
    const replacement = PRODUCTS_BY_ID[newProductId];
    updatePlan(planId, (prev) => {
      const alreadyExists = prev.items.some((i) => i.productId === newProductId);
      if (alreadyExists) {
        return {
          ...prev,
          items: prev.items.filter((i) => i.productId !== oldProductId),
        };
      }
      return {
        ...prev,
        items: prev.items.map((i) =>
          i.productId === oldProductId ? { ...i, productId: newProductId } : i
        ),
      };
    });
    if (replacement) {
      showToast(`Replaced with ${replacement.name}`);
    }
  };

  const addToCart = (productId: string, qty = 1) => {
    const product = PRODUCTS_BY_ID[productId];
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    showToast(`Added "${product.name}" to Cart`);
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    showToast('Removed from Cart');
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from comparison');
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('You can compare up to 4 products at a time');
        return prev;
      }
      showToast('Added to comparison');
      return [...prev, productId];
    });
  };

  const removeFromCompare = (productId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  };

  const clearCompare = () => {
    setCompareIds([]);
  };

  const updateProfile = (updater: (prev: UserProfile) => UserProfile) => {
    setProfile((prev) => updater(prev));
  };

  const resetLocalDemoData = () => {
    setPlans([]);
    setActivePlanId(null);
    setCart([]);
    setCompareIds([]);
    setProfile(DEFAULT_PROFILE);
    showToast('Local shopping data cleared');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => {
    const p = PRODUCTS_BY_ID[item.productId];
    return sum + (p ? p.demonstrationPrice * item.quantity : 0);
  }, 0);

  return (
    <StoreContext.Provider
      value={{
        hasEnteredApp,
        enterApp,
        returnToCover,
        activeView,
        navigate,
        selectedMissionId,
        selectedProductId,
        discoverCategory,
        setDiscoverCategory,
        searchQuery,
        setSearchQuery,
        plans,
        activePlanId,
        activePlan,
        setActivePlanId,
        createOrActivatePlan,
        updatePlan,
        savePlanStatus,
        duplicatePlan,
        deletePlan,
        addProductToPlan,
        removeProductFromPlan,
        updatePlanItemQty,
        replacePlanProduct,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        compareIds,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        profile,
        updateProfile,
        resetLocalDemoData,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
