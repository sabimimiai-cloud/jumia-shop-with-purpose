export type CategoryName =
  | 'Phones and Tablets'
  | 'Electronics'
  | 'Computing'
  | 'Home and Furniture'
  | 'Appliances'
  | 'Fashion'
  | 'Beauty'
  | 'Baby Products'
  | 'Sports and Lifestyle'
  | 'Travel Accessories'
  | 'Grocery and Household Essentials';

export const ALL_CATEGORIES: CategoryName[] = [
  'Phones and Tablets',
  'Electronics',
  'Computing',
  'Home and Furniture',
  'Appliances',
  'Fashion',
  'Beauty',
  'Baby Products',
  'Sports and Lifestyle',
  'Travel Accessories',
  'Grocery and Household Essentials',
];

export type MissionId =
  | 'new-home'
  | 'back-to-school'
  | 'work-setup'
  | 'new-baby'
  | 'travel-ready'
  | 'shop-on-budget'
  | 'custom';

export interface MissionDefinition {
  id: Exclude<MissionId, 'custom'>;
  title: string;
  shortDescription: string;
  guidanceSummary: string;
  imageUrl?: string;
  visualAccent: string;
  relevantCategories: string[];
  catalogCategories: CategoryName[];
  suggestedPriorities: string[];
  budgetPresets: number[];
  defaultBudget: number;
}

export type ProductVisualKey =
  | 'mattress'
  | 'refrigerator'
  | 'cookware'
  | 'curtains'
  | 'sofa'
  | 'storage-rack'
  | 'cleaning-kit'
  | 'laptop'
  | 'monitor'
  | 'keyboard-mouse'
  | 'office-chair'
  | 'desk'
  | 'printer'
  | 'smartphone'
  | 'tablet'
  | 'backpack'
  | 'stationery'
  | 'water-bottle'
  | 'baby-crib'
  | 'stroller'
  | 'baby-clothing'
  | 'feeding-set'
  | 'baby-monitor'
  | 'suitcase'
  | 'duffel-bag'
  | 'packing-cubes'
  | 'travel-adapter'
  | 'smart-tv'
  | 'blender'
  | 'standing-fan'
  | 'sneakers'
  | 'skincare-set'
  | 'household-bundle'
  | 'fitness-mat';

export interface ProductSeller {
  name: string;
  location: string;
  note: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryName;
  brand?: string;
  demonstrationPrice: number;
  shortAttribute: string;
  description: string;
  specifications: Record<string, string>;
  features: string[];
  missionTags: Exclude<MissionId, 'custom'>[];
  missionSubcategories: string[];
  visualKey: ProductVisualKey;
  rating?: number;
  reviewCount?: number;
  seller?: ProductSeller;
}

export type PlanStatus = 'draft' | 'saved' | 'completed';

export type PricePreference = 'value' | 'balanced' | 'premium';

export interface PlanItem {
  productId: string;
  quantity: number;
  priorityLabel?: string;
}

export interface PlanPreferences {
  priceRange: PricePreference;
  importantFeatures: string[];
  brandPreference: string;
  targetQuantity: number;
  notes: string;
}

export interface ShoppingPlan {
  id: string;
  title: string;
  missionId: MissionId;
  missionLabel: string;
  isCustom: boolean;
  customGoal?: string;
  budget: number;
  priorities: string[];
  preferences: PlanPreferences;
  items: PlanItem[];
  includeBufferGuidance: boolean;
  status: PlanStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface UserProfile {
  displayName: string;
  defaultBudget: number;
  showBufferGuidance: boolean;
  preferredCategories: CategoryName[];
  pricePreference: PricePreference;
}

export type AppView =
  | 'home'
  | 'missions'
  | 'mission-detail'
  | 'builder'
  | 'discover'
  | 'product-detail'
  | 'compare'
  | 'plan-workspace'
  | 'cart'
  | 'my-plans'
  | 'profile'
  | 'search';
