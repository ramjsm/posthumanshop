export type RarityLevel = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'experimental';

export type MutationCategory = 
  | 'neural-enhancement'
  | 'physical-augmentation' 
  | 'sensory-modification'
  | 'metabolic-alteration'
  | 'genetic-rewrite'
  | 'cybernetic-integration'
  | 'bio-weaponry'
  | 'aesthetic-modification';

export type RiskLevel = 'minimal' | 'moderate' | 'high' | 'extreme' | 'unknown';

export interface MutationEffect {
  id: string;
  name: string;
  description: string;
  modifier: number; // Positive or negative impact
  duration?: 'permanent' | 'temporary' | 'conditional';
}

export interface MutationRisk {
  id: string;
  name: string;
  description: string;
  probability: number; // 0-100
  severity: RiskLevel;
}

export interface Mutation {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  category: MutationCategory;
  price: number;
  currency: 'credits' | 'bio-tokens' | 'neural-essence';
  rarity: RarityLevel;
  
  // Effects and modifications
  effects: MutationEffect[];
  risks: MutationRisk[];
  prerequisites?: string[]; // Required mutations or conditions
  incompatibleWith?: string[]; // Mutation IDs that conflict
  
  // Corporate metadata
  manufacturer: string;
  model: string;
  version: string;
  approvalCode: string;
  
  // UI/Display
  imageUrl?: string;
  iconUrl?: string;
  glitchIntensity: number; // 0-10 for animation effects
  tags: string[];
  
  // Availability
  inStock: boolean;
  stockCount?: number;
  isNewRelease: boolean;
  isFeatured: boolean;
  isRestricted: boolean; // Requires special clearance
  
  // Analytics
  popularity: number; // 0-100
  successRate: number; // 0-100
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryInfo {
  id: MutationCategory;
  name: string;
  description: string;
  iconUrl: string;
  color: string; // Hex color for theming
  restrictionLevel: 'public' | 'licensed' | 'classified' | 'experimental';
}

export interface CartItem {
  mutation: Mutation;
  quantity: number;
  addedAt: Date;
  estimatedDelivery: Date;
}

export interface FilterOptions {
  categories: MutationCategory[];
  rarities: RarityLevel[];
  priceRange: [number, number];
  riskLevels: RiskLevel[];
  inStockOnly: boolean;
  sortBy: 'price' | 'rarity' | 'popularity' | 'name' | 'newest';
  sortOrder: 'asc' | 'desc';
}

export interface User {
  id: string;
  corporateId: string;
  clearanceLevel: number;
  bioCompatibilityScore: number;
  credits: number;
  bioTokens: number;
  neuralEssence: number;
  activeMutations: string[]; // Mutation IDs
  purchaseHistory: CartItem[];
}