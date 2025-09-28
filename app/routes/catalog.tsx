import { useState } from 'react';
import type { Route } from './+types/catalog';
import { SimpleMutationCard } from '~/components/catalog/SimpleMutationCard';
import { useFilters, useCart } from '~/stores/catalogStore';
import { CATEGORIES } from '~/data/mutations';
import type { MutationCategory, RarityLevel, FilterOptions } from '~/types/catalog';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Catalog - Become Post Human' },
    { name: 'description', content: 'Browse our extensive catalog of mutations, augmentations, and post-human modifications.' },
  ];
}

export default function Catalog() {
  const { filters, searchQuery, filteredMutations, setFilters, setSearchQuery } = useFilters();
  const { cartItemCount } = useCart();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const handleCategoryFilter = (category: MutationCategory, checked: boolean) => {
    const newCategories = checked 
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    setFilters({ categories: newCategories });
  };
  
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            MUTATION CATALOG
          </h1>
          <p className="text-gray-400 text-sm">
            AUTHORIZED PERSONNEL ONLY - CLEARANCE LEVEL 3 REQUIRED
          </p>
          
          <div className="mt-4 flex items-center gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mutations..."
              className="input flex-1 max-w-lg"
            />
            
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg border border-gray-600">
              <span className="text-green-400">🛒</span>
              <span className="text-sm">{cartItemCount} items</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMutations.map((mutation) => (
            <SimpleMutationCard key={mutation.id} mutation={mutation} />
          ))}
        </div>
        
        {filteredMutations.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No mutations found
            </h3>
            <p className="text-gray-500">Try adjusting your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
