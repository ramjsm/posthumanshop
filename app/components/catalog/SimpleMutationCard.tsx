import { useState } from 'react';
import type { Mutation } from '~/types/catalog';
import { useCart } from '~/stores/catalogStore';
import { getImageForMutation, getFallbackEmojiForMutation } from '~/utils/mutationImages';

interface MutationCardProps {
  mutation: Mutation;
}

export const SimpleMutationCard = ({ mutation }: MutationCardProps) => {
  const { addToCart } = useCart();
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!mutation.inStock) return;
    
    setAddingToCart(true);
    try {
      addToCart(mutation);
      await new Promise(resolve => setTimeout(resolve, 300));
    } finally {
      setAddingToCart(false);
    }
  };

  const formatPrice = (price: number) => {
    return `₡${price.toLocaleString()}`;
  };

  return (
    <div className="group relative bg-gradient-to-br from-dark-300/80 via-dark-200/40 to-dark-400/80 backdrop-blur-sm border border-primary-500/20 rounded-xl overflow-hidden hover:border-primary-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-500/20">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 via-transparent to-secondary-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Image Placeholder */}
      <div className="relative mb-6 bg-gradient-to-br from-primary-500/10 via-black/50 to-secondary-500/10 rounded-xl overflow-hidden border border-primary-500/30 group-hover:border-primary-400/50 transition-all duration-500">
        <div className="aspect-[4/3] flex items-center justify-center relative">
          {/* Dynamic image or placeholder based on mutation */}
          <div className="text-center z-10">
            {getImageForMutation(mutation) ? (
              <div className="relative">
                <img 
                  src={getImageForMutation(mutation)} 
                  alt={mutation.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-lg" />
              </div>
            ) : (
              <div className="text-6xl mb-3 opacity-70 filter drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                {getFallbackEmojiForMutation(mutation)}
              </div>
            )}
            <div className="absolute bottom-2 left-2 right-2 text-xs font-mono text-gray-300 uppercase tracking-wider bg-black/60 backdrop-blur-sm rounded px-2 py-1">
              {mutation.category.replace('-', ' ')}
            </div>
          </div>
          
          {/* Floating particles effect */}
          <div className="absolute inset-0">
            <div className="absolute top-4 left-4 w-1 h-1 bg-primary-400/60 rounded-full animate-pulse" />
            <div className="absolute top-8 right-6 w-1 h-1 bg-secondary-400/60 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="absolute bottom-6 left-8 w-1 h-1 bg-primary-300/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-4 right-4 w-1 h-1 bg-secondary-300/60 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
          </div>
        </div>
        
        {/* Overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Glitch effect for high-intensity mutations */}
        {mutation.glitchIntensity > 6 && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent animate-pulse" />
        )}
        
        {/* Scanning line animation */}
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          <div className="absolute -top-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-secondary-400/80 to-transparent animate-scan-line" />
          <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-400/80 to-transparent animate-scan-line" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Rarity indicator overlay */}
        <div className="absolute top-3 right-3">
          <div className={`w-4 h-4 rounded-full border-2 ${
            mutation.rarity === 'legendary' ? 'bg-yellow-400/20 border-yellow-400 animate-pulse shadow-lg shadow-yellow-400/50' :
            mutation.rarity === 'epic' ? 'bg-purple-400/20 border-purple-400 animate-pulse shadow-lg shadow-purple-400/50' :
            mutation.rarity === 'rare' ? 'bg-blue-400/20 border-blue-400 shadow-lg shadow-blue-400/30' :
            mutation.rarity === 'experimental' ? 'bg-red-400/20 border-red-400 animate-pulse shadow-lg shadow-red-400/50' :
            'bg-gray-400/20 border-gray-400'
          }`} />
        </div>
        
        {/* Stock status overlay */}
        {!mutation.inStock && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center rounded-xl">
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg px-4 py-2">
              <span className="text-red-400 font-mono text-sm font-bold uppercase tracking-wider">
                OUT OF STOCK
              </span>
            </div>
          </div>
        )}
      </div>
      
      <div className="relative z-10 p-6">
        <div className="mb-6">
          <h3 className="text-xl font-black text-white mb-3 group-hover:gradient-text transition-all duration-300">
            {mutation.name}
          </h3>
          
          <div className="flex items-center gap-2 mb-4">
            <span className={`px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-wider border ${
              mutation.rarity === 'legendary' ? 'bg-yellow-500/10 text-yellow-300 border-yellow-500/50 shadow-sm shadow-yellow-500/20' :
              mutation.rarity === 'epic' ? 'bg-purple-500/10 text-purple-300 border-purple-500/50 shadow-sm shadow-purple-500/20' :
              mutation.rarity === 'rare' ? 'bg-blue-500/10 text-blue-300 border-blue-500/50 shadow-sm shadow-blue-500/20' :
              mutation.rarity === 'experimental' ? 'bg-red-500/10 text-red-300 border-red-500/50 shadow-sm shadow-red-500/20' :
              'bg-gray-500/10 text-gray-300 border-gray-500/50'
            }`}>
              {mutation.rarity}
            </span>
            
            {mutation.isRestricted && (
              <span className="px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-wider bg-orange-500/10 text-orange-300 border border-orange-500/50">
                CLASSIFIED
              </span>
            )}
          </div>

          <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
            {mutation.description}
          </p>
        </div>

        {/* Effects Preview */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-gradient-to-r from-secondary-400 to-transparent" />
            <h4 className="text-xs font-mono text-secondary-400 uppercase tracking-wider">
              Enhancement Matrix
            </h4>
          </div>
          <div className="space-y-2">
            {mutation.effects.slice(0, 2).map((effect) => (
              <div key={effect.id} className="flex items-center gap-3 text-xs">
                <div className="w-2 h-2 bg-gradient-to-r from-secondary-500 to-primary-500 rounded-full" />
                <span className="text-gray-300 flex-1">+{effect.modifier}x {effect.name}</span>
                <div className="w-8 h-px bg-gradient-to-r from-primary-500/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-primary-500/20 pt-6">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-2xl font-black gradient-text mb-1">
                {formatPrice(mutation.price)}
              </div>
              <div className="text-xs font-mono text-gray-500">
                {mutation.manufacturer}
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${
                  mutation.inStock ? 'bg-secondary-500 shadow-sm shadow-secondary-500/50' : 'bg-red-500 shadow-sm shadow-red-500/50'
                }`} />
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                  {mutation.inStock ? 'Available' : 'Depleted'}
                </span>
              </div>
              {mutation.inStock && (
                <div className="text-xs font-mono text-gray-500">
                  {mutation.stockCount} units
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!mutation.inStock || addingToCart}
            className={`w-full py-3 text-sm font-mono font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 ${
              mutation.inStock 
                ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white border border-primary-500/50 hover:from-primary-500 hover:to-secondary-500 hover:shadow-lg hover:shadow-primary-500/30 neon-glow' 
                : 'bg-gray-800/50 text-gray-600 cursor-not-allowed border border-gray-700/50'
            } ${
              addingToCart ? 'opacity-50' : ''
            }`}
          >
            {addingToCart ? 'PROCESSING...' : (mutation.inStock ? 'ADD TO CART' : 'UNAVAILABLE')}
          </button>
        </div>
      </div>
    </div>
  );
};