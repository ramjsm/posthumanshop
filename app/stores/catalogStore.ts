import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { Mutation, FilterOptions, CartItem, User } from '~/types/catalog';
import { SAMPLE_MUTATIONS, searchMutations } from '~/data/mutations';

interface CatalogState {
  // Core data
  mutations: Mutation[];
  filteredMutations: Mutation[];
  
  // Filters & search
  filters: FilterOptions;
  searchQuery: string;
  
  // Cart
  cart: CartItem[];
  
  // User
  user: User | null;
  
  // UI state
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
  applyFilters: () => void;
  
  // Cart actions
  addToCart: (mutation: Mutation, quantity?: number) => void;
  removeFromCart: (mutationId: string) => void;
  updateCartQuantity: (mutationId: string, quantity: number) => void;
  clearCart: () => void;
  
  // User actions
  setUser: (user: User | null) => void;
  
  // Computed values
  getCartTotal: () => number;
  getCartItemCount: () => number;
  getMutationById: (id: string) => Mutation | undefined;
  getFeaturedMutations: () => Mutation[];
  getAvailableMutations: () => Mutation[];
}

// Utility function to apply filters
const applyFiltersLogic = (
  mutations: Mutation[], 
  filters: FilterOptions, 
  searchQuery: string
): Mutation[] => {
  let filtered = [...mutations];

  // Search filter
  if (searchQuery.trim()) {
    filtered = searchMutations(searchQuery);
  }

  // Category filter
  if (filters.categories.length > 0) {
    filtered = filtered.filter(mutation => 
      filters.categories.includes(mutation.category)
    );
  }

  // Rarity filter
  if (filters.rarities.length > 0) {
    filtered = filtered.filter(mutation => 
      filters.rarities.includes(mutation.rarity)
    );
  }

  // Price range filter
  const [minPrice, maxPrice] = filters.priceRange;
  filtered = filtered.filter(mutation => 
    mutation.price >= minPrice && mutation.price <= maxPrice
  );

  // Risk levels filter
  if (filters.riskLevels.length > 0) {
    filtered = filtered.filter(mutation =>
      mutation.risks.some(risk => filters.riskLevels.includes(risk.severity))
    );
  }

  // In stock filter
  if (filters.inStockOnly) {
    filtered = filtered.filter(mutation => mutation.inStock);
  }

  // Sorting
  filtered.sort((a, b) => {
    let comparison = 0;
    
    switch (filters.sortBy) {
      case 'price':
        comparison = a.price - b.price;
        break;
      case 'popularity':
        comparison = a.popularity - b.popularity;
        break;
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'newest':
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      case 'rarity':
        const rarityOrder = { 
          'common': 1, 'uncommon': 2, 'rare': 3, 
          'epic': 4, 'legendary': 5, 'experimental': 6 
        };
        comparison = rarityOrder[a.rarity] - rarityOrder[b.rarity];
        break;
      default:
        comparison = 0;
    }

    return filters.sortOrder === 'desc' ? -comparison : comparison;
  });

  return filtered;
};

export const useCatalogStore = create<CatalogState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    mutations: SAMPLE_MUTATIONS,
    filteredMutations: SAMPLE_MUTATIONS,
    filters: {
      categories: [],
      rarities: [],
      priceRange: [0, 500000],
      riskLevels: [],
      inStockOnly: false,
      sortBy: 'popularity',
      sortOrder: 'desc'
    },
    searchQuery: '',
    cart: [],
    user: null,
    isLoading: false,
    error: null,

    // Basic actions
    setLoading: (loading) => set({ isLoading: loading }),
    
    setError: (error) => set({ error, isLoading: false }),
    
    setSearchQuery: (query) => {
      const { mutations, filters } = get();
      set({ 
        searchQuery: query,
        filteredMutations: applyFiltersLogic(mutations, filters, query)
      });
    },
    
    setFilters: (newFilters) => {
      const { mutations, filters: currentFilters, searchQuery } = get();
      const updatedFilters = { ...currentFilters, ...newFilters };
      set({ 
        filters: updatedFilters,
        filteredMutations: applyFiltersLogic(mutations, updatedFilters, searchQuery)
      });
    },
    
    applyFilters: () => {
      const { mutations, filters, searchQuery } = get();
      set({ 
        filteredMutations: applyFiltersLogic(mutations, filters, searchQuery)
      });
    },

    // Cart actions
    addToCart: (mutation, quantity = 1) => {
      const { cart } = get();
      const existingItem = cart.find(item => item.mutation.id === mutation.id);
      
      if (existingItem) {
        set({
          cart: cart.map(item =>
            item.mutation.id === mutation.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        });
      } else {
        const estimatedDelivery = new Date();
        estimatedDelivery.setDate(estimatedDelivery.getDate() + 14); // 2 weeks
        
        set({
          cart: [
            ...cart,
            {
              mutation,
              quantity,
              addedAt: new Date(),
              estimatedDelivery
            }
          ]
        });
      }
    },
    
    removeFromCart: (mutationId) => {
      const { cart } = get();
      set({
        cart: cart.filter(item => item.mutation.id !== mutationId)
      });
    },
    
    updateCartQuantity: (mutationId, quantity) => {
      const { cart } = get();
      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        set({
          cart: cart.filter(item => item.mutation.id !== mutationId)
        });
      } else {
        set({
          cart: cart.map(item =>
            item.mutation.id === mutationId
              ? { ...item, quantity }
              : item
          )
        });
      }
    },
    
    clearCart: () => set({ cart: [] }),

    // User actions
    setUser: (user) => set({ user }),

    // Computed values (these don't trigger re-renders unless used)
    getCartTotal: () => {
      const { cart } = get();
      return cart.reduce((total, item) => total + (item.mutation.price * item.quantity), 0);
    },
    
    getCartItemCount: () => {
      const { cart } = get();
      return cart.reduce((count, item) => count + item.quantity, 0);
    },
    
    getMutationById: (id) => {
      const { mutations } = get();
      return mutations.find(mutation => mutation.id === id);
    },
    
    getFeaturedMutations: () => {
      const { mutations } = get();
      return mutations.filter(mutation => mutation.isFeatured);
    },
    
    getAvailableMutations: () => {
      const { mutations } = get();
      return mutations.filter(mutation => mutation.inStock);
    }
  }))
);

// Selector hooks for optimized performance
export const useCart = () => {
  const cart = useCatalogStore(state => state.cart);
  const addToCart = useCatalogStore(state => state.addToCart);
  const removeFromCart = useCatalogStore(state => state.removeFromCart);
  const updateCartQuantity = useCatalogStore(state => state.updateCartQuantity);
  const clearCart = useCatalogStore(state => state.clearCart);
  const getCartTotal = useCatalogStore(state => state.getCartTotal);
  const getCartItemCount = useCatalogStore(state => state.getCartItemCount);
  
  return {
    cart,
    cartTotal: getCartTotal(),
    cartItemCount: getCartItemCount(),
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
  };
};

export const useFilters = () => {
  const filters = useCatalogStore(state => state.filters);
  const searchQuery = useCatalogStore(state => state.searchQuery);
  const filteredMutations = useCatalogStore(state => state.filteredMutations);
  const setFilters = useCatalogStore(state => state.setFilters);
  const setSearchQuery = useCatalogStore(state => state.setSearchQuery);
  
  return {
    filters,
    searchQuery,
    filteredMutations,
    setFilters,
    setSearchQuery
  };
};

export const useMutations = () => {
  const mutations = useCatalogStore(state => state.mutations);
  const getMutationById = useCatalogStore(state => state.getMutationById);
  const getFeaturedMutations = useCatalogStore(state => state.getFeaturedMutations);
  const getAvailableMutations = useCatalogStore(state => state.getAvailableMutations);
  
  return {
    mutations,
    getMutationById,
    featuredMutations: getFeaturedMutations(),
    availableMutations: getAvailableMutations()
  };
};

export const useUser = () => {
  const user = useCatalogStore(state => state.user);
  const setUser = useCatalogStore(state => state.setUser);
  
  return {
    user,
    setUser
  };
};

export const useLoadingState = () => {
  const isLoading = useCatalogStore(state => state.isLoading);
  const error = useCatalogStore(state => state.error);
  const setLoading = useCatalogStore(state => state.setLoading);
  const setError = useCatalogStore(state => state.setError);
  
  return {
    isLoading,
    error,
    setLoading,
    setError
  };
};