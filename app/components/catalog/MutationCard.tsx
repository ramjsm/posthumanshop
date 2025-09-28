import { useState } from 'react';
import type { Mutation, RarityLevel } from '~/types/catalog';
import { useCart } from '~/stores/catalogStore';

interface MutationCardProps {
  mutation: Mutation;
  compact?: boolean;
  onViewDetails?: (mutation: Mutation) => void;
}

const RARITY_COLORS: Record<RarityLevel, string> = {
  common: 'border-gray-400 text-gray-400',
  uncommon: 'border-green-400 text-green-400',
  rare: 'border-blue-400 text-blue-400',
  epic: 'border-purple-400 text-purple-400',
  legendary: 'border-yellow-400 text-yellow-400',
  experimental: 'border-red-400 text-red-400 animate-pulse',
};

const RARITY_GLOWS: Record<RarityLevel, string> = {
  common: 'hover:shadow-gray-400/20',
  uncommon: 'hover:shadow-green-400/20',
  rare: 'hover:shadow-blue-400/20',
  epic: 'hover:shadow-purple-400/20',
  legendary: 'hover:shadow-yellow-400/20',
  experimental: 'hover:shadow-red-400/30 hover:animate-pulse-glow',
};

const formatPrice = (price: number, currency: string) => {
  const formatted = price.toLocaleString();
  switch (currency) {
    case 'credits': return `₡${formatted}`;
    case 'bio-tokens': return `🧬${formatted}`;
    case 'neural-essence': return `⚡${formatted}`;
    default: return `${formatted} ${currency}`;
  }
};

export const MutationCard = ({ mutation, compact = false, onViewDetails }: MutationCardProps) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!mutation.inStock) return;
    
    setAddingToCart(true);
    try {
      addToCart(mutation);
      // Brief animation feedback
      await new Promise(resolve => setTimeout(resolve, 300));
    } finally {
      setAddingToCart(false);
    }
  };

  const handleCardClick = () => {
    onViewDetails?.(mutation);
  };

  const glitchIntensity = mutation.glitchIntensity;
  const shouldGlitch = glitchIntensity > 5 && isHovered;

  return (
    <div
      className={`
        group relative overflow-hidden cursor-pointer
        bg-dark-200 border border-gray-800 rounded-lg
        transition-all duration-300 hover:border-primary-500
        ${RARITY_GLOWS[mutation.rarity]}
        ${compact ? 'p-4' : 'p-6'}
        ${shouldGlitch ? 'animate-glitch' : ''}
        ${mutation.isNewRelease ? 'ring-1 ring-primary-500/30' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Scan line effect for high glitch intensity */}
      {glitchIntensity > 7 && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-scan-lines opacity-30" />
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary-500 animate-scan-line opacity-60" />
        </div>
      )}

      {/* New release indicator */}
      {mutation.isNewRelease && (
        <div className="absolute -right-8 top-4 rotate-12 bg-gradient-primary text-dark-500 text-xs font-bold px-8 py-1 animate-pulse">
          NEW
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0">
          <h3 className={`
            font-bold text-lg text-white mb-1 truncate
            ${shouldGlitch ? 'animate-glitch-text' : ''}
            ${mutation.isFeatured ? 'text-glow' : ''}
          `}>
            {mutation.name}
          </h3>
          
          <div className="flex items-center gap-2 mb-2">
            <span className={`
              text-xs px-2 py-1 rounded-full border font-mono uppercase
              ${RARITY_COLORS[mutation.rarity]}
            `}>
              {mutation.rarity}
            </span>
            
            {mutation.isRestricted && (
              <span className="text-xs px-2 py-1 rounded-full bg-warning-500/20 text-warning-500 border border-warning-500/30 font-mono">
                RESTRICTED
              </span>
            )}
            
            <span className="text-xs text-gray-500 font-mono">
              {mutation.approvalCode}
            </span>
          </div>

          <p className="text-sm text-gray-300 mb-3 line-clamp-2">
            {mutation.description}
          </p>
        </div>
      </div>

      {/* Effects Preview */}
      {!compact && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-primary-400 mb-2 uppercase tracking-wider">
            Primary Effects
          </h4>
          <div className="space-y-1">
            {mutation.effects.slice(0, 2).map((effect) => (
              <div key={effect.id} className="text-xs text-gray-400 flex items-center gap-2">
                <span className="w-1 h-1 bg-primary-500 rounded-full animate-pulse" />
                <span className="font-mono">+{effect.modifier}x</span>
                <span>{effect.name}</span>
              </div>
            ))}
            {mutation.effects.length > 2 && (
              <div className="text-xs text-gray-500">
                +{mutation.effects.length - 2} more effects...
              </div>
            )}
          </div>
        </div>
      )}

      {/* Risk Assessment */}
      {mutation.risks.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-danger-400 font-semibold uppercase tracking-wider">
              Risk Assessment
            </span>
            <div className="flex gap-1">
              {mutation.risks.slice(0, 3).map((risk, index) => (
                <div
                  key={risk.id}
                  className={`w-2 h-2 rounded-full ${
                    risk.severity === 'extreme' ? 'bg-red-500 animate-pulse' :
                    risk.severity === 'high' ? 'bg-orange-500' :
                    risk.severity === 'moderate' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-400">
            {mutation.risks[0]?.name} ({mutation.risks[0]?.probability}% chance)
          </div>
        </div>
      )}

      {/* Stats Bar */}
      <div className="flex items-center gap-4 mb-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Success Rate:</span>
          <div className="flex-1 bg-gray-800 rounded-full h-2 w-16">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                mutation.successRate >= 90 ? 'bg-green-500' :
                mutation.successRate >= 70 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${mutation.successRate}%` }}
            />
          </div>
          <span className="text-white font-mono">{mutation.successRate}%</span>
        </div>
        
        <div className="text-gray-500">
          Pop: {mutation.popularity}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-2xl font-bold text-primary-500 font-mono">
            {formatPrice(mutation.price, mutation.currency)}
          </div>
          <div className="text-xs text-gray-500">
            by {mutation.manufacturer}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Stock indicator */}
          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${
              mutation.inStock ? 'bg-green-500 animate-pulse' : 'bg-red-500'
            }`} />
            <span className="text-xs text-gray-500">
              {mutation.inStock ? 
                (mutation.stockCount ? `${mutation.stockCount} left` : 'In Stock') : 
                'Out of Stock'
              }
            </span>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            disabled={!mutation.inStock || addingToCart}
            className={`
              px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200
              ${mutation.inStock 
                ? 'bg-gradient-primary text-dark-500 hover:shadow-glow transform hover:-translate-y-0.5 active:translate-y-0' 
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }
              ${addingToCart ? 'animate-pulse' : ''}
            `}
          >
            {addingToCart ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-dark-500 border-t-transparent rounded-full animate-spin" />
                Adding...
              </span>
            ) : (
              mutation.inStock ? 'Add to Cart' : 'Out of Stock'
            )}
          </button>
        </div>
      </div>

      {/* Holographic overlay */}
      {mutation.isFeatured && (
        <div className="absolute inset-0 bg-hologram opacity-5 pointer-events-none" />
      )}
    </div>
  );
};