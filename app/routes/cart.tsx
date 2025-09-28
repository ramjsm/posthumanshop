import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import type { Route } from './+types/cart';
import { useCart } from '~/stores/catalogStore';
import { getImageForMutation, getFallbackEmojiForMutation } from '~/utils/mutationImages';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Secure Checkout - Become Post Human' },
    { name: 'description', content: 'Complete your transformation. Secure checkout for your selected mutations and augmentations.' },
  ];
}

export default function Cart() {
  const { cart, cartTotal, cartItemCount, updateCartQuantity, removeFromCart, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [agreementAccepted, setAgreementAccepted] = useState(false);
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return `₡${price.toLocaleString()}`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handlePurchase = async () => {
    if (!agreementAccepted) {
      alert('You must accept the Biomodification Agreement to proceed.');
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    clearCart();
    navigate('/confirmation');
  };


  return (
    <div className="min-h-screen bg-dark-500">
      {/* Header */}
      <div className="bg-dark-400/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-primary-500 hover:text-primary-400 transition-colors">
              ← BECOME POST HUMAN
            </Link>
            <h1 className="text-xl font-semibold text-white">
              SECURE CHECKOUT
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          // Empty Cart
          <div className="text-center py-16">
            <div className="text-6xl mb-6 opacity-50">🛒</div>
            <h2 className="text-2xl font-bold text-gray-400 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8">
              Browse our catalog to find the perfect mutations for your transformation.
            </p>
            <Link to="/" className="btn-primary">
              BROWSE MUTATIONS
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-dark-200 border border-gray-800 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Selected Mutations ({cartItemCount} items)
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-danger-400 hover:text-danger-300 text-sm transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-6">
                  {cart.map((item) => (
                    <div key={item.mutation.id} className="bg-dark-300 border border-gray-700 rounded-lg p-6">
                      <div className="flex gap-4 mb-4">
                        {/* Image or Placeholder */}
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 bg-gradient-to-br from-dark-400 to-dark-200 rounded-lg overflow-hidden">
                            {getImageForMutation(item.mutation) ? (
                              <img 
                                src={getImageForMutation(item.mutation)!} 
                                alt={item.mutation.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="text-2xl opacity-60">
                                  {getFallbackEmojiForMutation(item.mutation)}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-white">
                              {item.mutation.name}
                            </h3>
                            <button
                              onClick={() => removeFromCart(item.mutation.id)}
                              className="text-danger-400 hover:text-danger-300 ml-4 transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                          <div className="flex items-center gap-3 mb-3">
                            <span className={`px-2 py-1 rounded text-xs uppercase border ${
                              item.mutation.rarity === 'legendary' ? 'bg-yellow-900 text-yellow-300 border-yellow-500' :
                              item.mutation.rarity === 'epic' ? 'bg-purple-900 text-purple-300 border-purple-500' :
                              item.mutation.rarity === 'rare' ? 'bg-blue-900 text-blue-300 border-blue-500' :
                              'bg-gray-700 text-gray-300 border-gray-500'
                            }`}>
                              {item.mutation.rarity}
                            </span>
                            <span className="text-gray-400 text-sm">
                              by {item.mutation.manufacturer}
                            </span>
                          </div>
                          <p className="text-gray-400 text-sm mb-4">
                            {item.mutation.description}
                          </p>
                          
                          {/* Primary Effects */}
                          <div className="mb-4">
                            <h4 className="text-primary-400 text-sm font-semibold mb-2">EFFECTS:</h4>
                            <div className="space-y-1">
                              {item.mutation.effects.slice(0, 2).map((effect) => (
                                <div key={effect.id} className="text-xs text-gray-400 flex items-center gap-2">
                                  <span className="w-1 h-1 bg-primary-500 rounded-full"></span>
                                  <span>+{effect.modifier}x {effect.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="text-xs text-gray-500">
                            Expected delivery: {formatDate(item.estimatedDelivery)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <label className="text-sm text-gray-400">Quantity:</label>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateCartQuantity(item.mutation.id, item.quantity - 1)}
                              className="w-8 h-8 bg-dark-400 border border-gray-600 rounded text-white hover:bg-dark-300 transition-colors"
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.mutation.id, item.quantity + 1)}
                              className="w-8 h-8 bg-dark-400 border border-gray-600 rounded text-white hover:bg-dark-300 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-500">
                            {formatPrice(item.mutation.price * item.quantity)}
                          </div>
                          {item.quantity > 1 && (
                            <div className="text-sm text-gray-400">
                              {formatPrice(item.mutation.price)} each
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Checkout Summary */}
            <div className="lg:col-span-1">
              <div className="bg-dark-200 border border-gray-800 rounded-lg p-6 sticky top-8">
                <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Items ({cartItemCount})</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Installation Fee</span>
                    <span>{formatPrice(Math.round(cartTotal * 0.15))}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Corporate Insurance</span>
                    <span>{formatPrice(Math.round(cartTotal * 0.05))}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-4 mb-4">
                    <div className="flex justify-between text-lg font-bold text-white">
                      <span>Total Enhancement Cost</span>
                      <span>{formatPrice(Math.round(cartTotal * 1.2))}</span>
                    </div>
                  </div>
                  
                  <div className="bg-dark-300 border border-primary-500/30 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-primary-400 mb-3">PAYMENT STRUCTURE</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-300">
                        <span>Payment Commitment (Today)</span>
                        <span className="text-primary-400 font-semibold">{formatPrice(0)}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Final Payment (After Body Scan)</span>
                        <span className="text-white font-semibold">{formatPrice(Math.round(cartTotal * 1.2))}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">
                      No payment required today. Your commitment reserves enhancement slots and authorizes final payment upon successful body scan completion.
                    </p>
                  </div>
                </div>

                {/* Biomodification Agreement */}
                <div className="bg-dark-300 border border-gray-700 rounded p-4 mb-6">
                  <h4 className="text-primary-400 text-sm font-semibold mb-3">BIOMODIFICATION AGREEMENT</h4>
                  <div className="text-xs text-gray-400 mb-4 max-h-32 overflow-y-auto">
                    <p className="mb-2">
                      By proceeding, you acknowledge and accept the following terms:
                    </p>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>All biomodifications are PERMANENT and IRREVERSIBLE</li>
                      <li>Success rates are estimates and not guarantees</li>
                      <li>Post-human status may result in social isolation</li>
                      <li>Become Post Human Corp. is not liable for identity crisis</li>
                      <li>Warranty void if exposed to magnetic fields</li>
                      <li>May cause unexpected mutation interactions</li>
                    </ul>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreementAccepted}
                      onChange={(e) => setAgreementAccepted(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                      agreementAccepted
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-600'
                    }`}>
                      {agreementAccepted && (
                        <span className="text-dark-500 text-xs">✓</span>
                      )}
                    </div>
                    <span className="text-sm text-gray-300">
                      I accept the terms and conditions
                    </span>
                  </label>
                </div>

                {/* Payment Commitment Button */}
                <button
                  onClick={handlePurchase}
                  disabled={isProcessing || !agreementAccepted}
                  className={`w-full py-4 text-lg font-bold rounded-lg transition-all duration-300 ${
                    isProcessing || !agreementAccepted
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary-600 to-primary-500 text-dark-500 hover:from-primary-500 hover:to-primary-400 animate-pulse-glow'
                  }`}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-dark-500 border-t-transparent rounded-full animate-spin"></div>
                      PROCESSING COMMITMENT...
                    </span>
                  ) : (
                    `COMMIT TO TRANSFORMATION - ${formatPrice(Math.round(cartTotal * 1.2))}`
                  )}
                </button>
                
                <p className="text-xs text-gray-500 text-center mt-2">
                  This creates a payment commitment. Final payment will be processed after body scan approval.
                </p>

                <p className="text-xs text-gray-600 text-center mt-4">
                  Secure checkout powered by QuantumCrypt™ technology
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}