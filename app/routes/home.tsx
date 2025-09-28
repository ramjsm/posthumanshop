import { useState } from 'react';
import { Link } from 'react-router';
import type { Route } from "./+types/home";
import { SimpleMutationCard } from '~/components/catalog/SimpleMutationCard';
import { useFilters, useCart } from '~/stores/catalogStore';
import { CATEGORIES } from '~/data/mutations';
import type { MutationCategory, RarityLevel } from '~/types/catalog';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Become Post Human - Transcend Your Potential" },
    { name: "description", content: "Welcome to the future of human evolution. Browse our catalog of mutations, augmentations, and post-human modifications." },
  ];
}

export default function Home() {
  const { filters, searchQuery, filteredMutations, setFilters, setSearchQuery } = useFilters();
  const { cartItemCount } = useCart();
  const [showCatalog, setShowCatalog] = useState(false);
  
  const handleCategoryFilter = (category: MutationCategory, checked: boolean) => {
    const newCategories = checked 
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    setFilters({ categories: newCategories });
  };
  
  const handleRarityFilter = (rarity: RarityLevel, checked: boolean) => {
    const newRarities = checked
      ? [...filters.rarities, rarity]
      : filters.rarities.filter(r => r !== rarity);
    setFilters({ rarities: newRarities });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary-900/20 via-black to-secondary-900/10 pointer-events-none" />
      
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-secondary-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-primary-400/3 rounded-full blur-2xl animate-float" />
      </div>
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-primary-500/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-2 h-8 bg-gradient-to-b from-primary-400 to-secondary-400 rounded-full" />
              <h1 className="text-2xl font-bold gradient-text tracking-wider">
                BIOTECH NEXUS
              </h1>
            </div>
            
            {/* Navigation */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">CATALOG</span>
              <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">PROFILE</span>
              <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">ORDERS</span>
            </div>
            
            {/* Cart indicator */}
            <Link to="/cart" className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-primary-600/20 to-secondary-600/20 border border-primary-500/30 rounded-lg hover:border-primary-400/50 transition-all neon-glow">
              <span className="text-secondary-400">🛒</span>
              <span className="text-sm font-medium">{cartItemCount}</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          {/* Left side - Main content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full" />
                <span className="text-sm font-mono text-gray-400 uppercase tracking-wider">Est. 2087</span>
              </div>
              
              <h2 className="text-7xl font-black leading-tight">
                <span className="block text-white">POST</span>
                <span className="block gradient-text">HUMAN</span>
                <span className="block text-white text-4xl font-light mt-2">EVOLUTION</span>
              </h2>
            </div>
            
            <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
              Transcend biological limitations through advanced <strong className="gradient-text">biotechnology</strong>. 
              Your genetic potential awaits activation.
            </p>
            
            <div className="flex items-center gap-6">
              <button className="btn-primary px-8 py-4 text-lg font-semibold">
                BROWSE CATALOG
              </button>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-px bg-gradient-to-r from-primary-500 to-transparent" />
                <span className="font-mono">CLEARANCE REQUIRED</span>
              </div>
            </div>
          </div>
          
          {/* Right side - Hero Video */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10 rounded-2xl border border-primary-500/20 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-4 rounded-xl border border-primary-400/30 overflow-hidden">
                <video 
                  className="w-full h-full object-cover rounded-xl" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                >
                  <source src="/video/hero.mp4" type="video/mp4" />
                  {/* Fallback for browsers that don't support video */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-600/20 to-secondary-600/20">
                    <div className="text-8xl opacity-20">🧬</div>
                  </div>
                </video>
                
                {/* Video overlay effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-secondary-500/20 pointer-events-none" />
                
                {/* Scanning lines */}
                <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary-400 to-transparent animate-scan-line" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent animate-scan-line" style={{ animationDelay: '1.5s' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Status indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-gradient-to-r from-secondary-600/10 to-transparent border border-secondary-500/30 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-secondary-500 rounded-full animate-pulse" />
              <span className="text-secondary-400 font-semibold text-sm uppercase tracking-wider">System Status</span>
            </div>
            <p className="text-white font-bold text-lg">OPERATIONAL</p>
            <p className="text-gray-400 text-sm">All enhancement protocols active</p>
          </div>
          
          <div className="bg-gradient-to-r from-primary-600/10 to-transparent border border-primary-500/30 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">Security Level</span>
            </div>
            <p className="text-white font-bold text-lg">CLASSIFIED</p>
            <p className="text-gray-400 text-sm">Tier 3 authorization required</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-600/10 to-transparent border border-purple-500/30 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
              <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Network</span>
            </div>
            <p className="text-white font-bold text-lg">QUANTUM SYNC</p>
            <p className="text-gray-400 text-sm">Neural link established</p>
          </div>
        </div>

        {/* Catalog Section */}
        <div className="border-t border-primary-500/20 pt-16">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-5xl font-black text-white mb-2">
                ENHANCEMENT <span className="gradient-text">CATALOG</span>
              </h3>
              <p className="text-gray-400 text-lg font-mono">
                {">>>"} CLASSIFIED ACCESS TERMINAL
              </p>
            </div>
            <div className="hidden lg:flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-mono text-gray-400">CLEARANCE LEVEL</p>
                <p className="text-2xl font-bold gradient-text">OMEGA-3</p>
              </div>
              <div className="w-16 h-16 rounded-full border-2 border-primary-500/50 flex items-center justify-center bg-gradient-to-br from-primary-500/20 to-secondary-500/20">
                <span className="text-2xl">🔒</span>
              </div>
            </div>
          </div>
          
          {/* Search and Filters */}
          <div className="mb-12">
            <div className="bg-gradient-to-r from-dark-300/50 via-dark-200/30 to-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8 mb-8">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-gradient-to-r from-secondary-400 to-transparent" />
                  <span className="text-secondary-400 font-mono text-sm uppercase tracking-wider">Neural Search Interface</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
                </div>
                
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter search parameters..."
                    className="w-full bg-dark-400/80 border border-primary-500/30 rounded-xl px-6 py-4 text-lg text-white placeholder-gray-500 focus:border-primary-400/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <span className="text-sm font-mono">[ENTER]</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <button
                onClick={() => setFilters({ categories: [], rarities: [], inStockOnly: false })}
                className={`px-6 py-3 rounded-lg font-mono text-sm uppercase tracking-wider transition-all ${
                  filters.categories.length === 0 && filters.rarities.length === 0 && !filters.inStockOnly
                    ? 'bg-gradient-to-r from-primary-500/30 to-secondary-500/30 border border-primary-400/50 text-white neon-glow' 
                    : 'bg-dark-300/30 border border-gray-600/50 text-gray-400 hover:border-primary-500/30 hover:text-primary-400'
                }`}
              >
                ALL CATEGORIES
              </button>
              
              <button
                onClick={() => setFilters({ rarities: ['legendary', 'epic'] })}
                className={`px-6 py-3 rounded-lg font-mono text-sm uppercase tracking-wider transition-all ${
                  filters.rarities.includes('legendary') || filters.rarities.includes('epic')
                    ? 'bg-gradient-to-r from-primary-500/30 to-secondary-500/30 border border-primary-400/50 text-white neon-glow' 
                    : 'bg-dark-300/30 border border-gray-600/50 text-gray-400 hover:border-primary-500/30 hover:text-primary-400'
                }`}
              >
                PREMIUM TIER
              </button>
              
              <button
                onClick={() => setFilters({ categories: ['neural-enhancement'] })}
                className={`px-6 py-3 rounded-lg font-mono text-sm uppercase tracking-wider transition-all ${
                  filters.categories.includes('neural-enhancement')
                    ? 'bg-gradient-to-r from-primary-500/30 to-secondary-500/30 border border-primary-400/50 text-white neon-glow' 
                    : 'bg-dark-300/30 border border-gray-600/50 text-gray-400 hover:border-primary-500/30 hover:text-primary-400'
                }`}
              >
                NEURAL
              </button>
              
              <button
                onClick={() => setFilters({ categories: ['physical-augmentation'] })}
                className={`px-6 py-3 rounded-lg font-mono text-sm uppercase tracking-wider transition-all ${
                  filters.categories.includes('physical-augmentation')
                    ? 'bg-gradient-to-r from-primary-500/30 to-secondary-500/30 border border-primary-400/50 text-white neon-glow' 
                    : 'bg-dark-300/30 border border-gray-600/50 text-gray-400 hover:border-primary-500/30 hover:text-primary-400'
                }`}
              >
                PHYSICAL
              </button>
              
              <button
                onClick={() => setFilters({ inStockOnly: !filters.inStockOnly })}
                className={`px-6 py-3 rounded-lg font-mono text-sm uppercase tracking-wider transition-all ${
                  filters.inStockOnly
                    ? 'bg-gradient-to-r from-primary-500/30 to-secondary-500/30 border border-primary-400/50 text-white neon-glow' 
                    : 'bg-dark-300/30 border border-gray-600/50 text-gray-400 hover:border-primary-500/30 hover:text-primary-400'
                }`}
              >
                AVAILABLE ONLY
              </button>
            </div>
            
            {/* Results count */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 bg-dark-300/50 backdrop-blur-sm border border-primary-500/30 rounded-xl px-6 py-3">
                <div className="w-2 h-2 bg-secondary-500 rounded-full animate-pulse" />
                <span className="font-mono text-sm text-gray-300">
                  <strong className="text-white">{filteredMutations.length}</strong> enhancements detected
                </span>
                {(searchQuery || filters.categories.length > 0 || filters.rarities.length > 0 || filters.inStockOnly) && (
                  <div className="flex items-center gap-2">
                    <div className="w-px h-4 bg-primary-500/50" />
                    <span className="text-primary-400 font-mono text-xs uppercase tracking-wider">FILTERED</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Mutations Grid */}
          {filteredMutations.length === 0 ? (
            <div className="text-center py-20">
              <div className="mb-8">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full border border-primary-500/30 flex items-center justify-center">
                  <span className="text-4xl opacity-50">🔍</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                NO MATCHES FOUND
              </h3>
              <p className="text-gray-400 font-mono text-sm mb-6">
                {">>>"} ADJUST SEARCH PARAMETERS
              </p>
              <button
                onClick={() => {
                  setFilters({ categories: [], rarities: [], inStockOnly: false });
                  setSearchQuery('');
                }}
                className="btn-primary"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
              {filteredMutations.map((mutation) => (
                <SimpleMutationCard key={mutation.id} mutation={mutation} />
              ))}
            </div>
          )}
          
          {/* Load more placeholder */}
          {filteredMutations.length > 0 && (
            <div className="mt-12 text-center">
              <button className="btn-ghost">
                Load More Mutations
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Corporate Stats */}
      <div className="relative py-20 border-t border-primary-500/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/10 via-transparent to-secondary-900/10" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h4 className="text-3xl font-black text-white mb-4">
              CORPORATE <span className="gradient-text">METRICS</span>
            </h4>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent mx-auto" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/5 border border-primary-500/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-black gradient-text mb-2">2.4M+</div>
              <div className="text-sm font-mono text-gray-400 uppercase tracking-wider">PROCEDURES</div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent mt-3" />
            </div>
            
            <div className="bg-gradient-to-br from-secondary-500/10 via-transparent to-primary-500/5 border border-secondary-500/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-black gradient-text mb-2">847</div>
              <div className="text-sm font-mono text-gray-400 uppercase tracking-wider">VARIANTS</div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-secondary-500/50 to-transparent mt-3" />
            </div>
            
            <div className="bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/5 border border-primary-500/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-black gradient-text mb-2">99.2%</div>
              <div className="text-sm font-mono text-gray-400 uppercase tracking-wider">SATISFACTION*</div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent mt-3" />
            </div>
            
            <div className="bg-gradient-to-br from-secondary-500/10 via-transparent to-primary-500/5 border border-secondary-500/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-black gradient-text mb-2">24/7</div>
              <div className="text-sm font-mono text-gray-400 uppercase tracking-wider">SUPPORT</div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-secondary-500/50 to-transparent mt-3" />
            </div>
          </div>
          
          <p className="text-xs font-mono text-gray-600 text-center mt-12">
            *Among clients who retained sufficient cognitive function for evaluation
          </p>
        </div>
      </div>
      
      {/* Footer */}
      <div className="bg-black border-t border-primary-500/30 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-primary-500" />
              <div className="w-3 h-3 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full" />
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-secondary-500" />
            </div>
            
            <p className="text-gray-400 font-mono text-sm mb-4 uppercase tracking-wider">
              © 2087 BIOTECH NEXUS CORPORATION
            </p>
            
            <div className="max-w-2xl mx-auto">
              <p className="text-xs text-gray-600 font-mono leading-relaxed">
                "When biological evolution reaches its limits, technological transcendence begins."
              </p>
              <p className="text-xs text-gray-700 mt-2">
                - Dr. Elena Vasquez, Chief Genetic Architect
              </p>
            </div>
          </div>
          
          <div className="border-t border-primary-500/20 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <h5 className="text-sm font-mono text-primary-400 mb-3 uppercase tracking-wider">Legal</h5>
                <div className="space-y-1 text-xs text-gray-500">
                  <p>Privacy Policy</p>
                  <p>Terms of Enhancement</p>
                  <p>Liability Waivers</p>
                </div>
              </div>
              
              <div>
                <h5 className="text-sm font-mono text-primary-400 mb-3 uppercase tracking-wider">Support</h5>
                <div className="space-y-1 text-xs text-gray-500">
                  <p>Emergency Protocols</p>
                  <p>Post-Procedure Care</p>
                  <p>Mutation Reversal*</p>
                </div>
              </div>
              
              <div>
                <h5 className="text-sm font-mono text-primary-400 mb-3 uppercase tracking-wider">Contact</h5>
                <div className="space-y-1 text-xs text-gray-500">
                  <p>Neural-Link: NEXUS-2087</p>
                  <p>Emergency: {"∞"}.HELP.NOW</p>
                  <p>HQ: Orbital Station {"Γ"}-7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
