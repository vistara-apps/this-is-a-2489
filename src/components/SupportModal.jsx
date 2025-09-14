import React, { useState } from 'react';
import { X, Heart, Star, Gift } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SupportModal = ({ creator, onClose }) => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [isOneTime, setIsOneTime] = useState(false);
  const [processing, setProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSupport = async () => {
    setProcessing(true);
    try {
      await createSession();
      
      // Simulate success
      setTimeout(() => {
        setProcessing(false);
        alert(`Thank you for supporting ${creator.name}! Your NFT badge will be minted shortly.`);
        onClose();
      }, 2000);
    } catch (error) {
      setProcessing(false);
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const selectedAmount = selectedTier ? selectedTier.price : parseFloat(customAmount) || 0;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img 
                src={creator.profileImage} 
                alt={creator.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h2 className="text-xl font-bold text-text-primary">Support {creator.name}</h2>
                <p className="text-text-secondary">{creator.category}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <div className="flex gap-4 mb-4">
              <button
                onClick={() => setIsOneTime(false)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  !isOneTime ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                }`}
              >
                Monthly Subscription
              </button>
              <button
                onClick={() => setIsOneTime(true)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isOneTime ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                }`}
              >
                One-time Donation
              </button>
            </div>
          </div>

          {!isOneTime && (
            <div className="space-y-3 mb-6">
              <h3 className="font-semibold text-text-primary">Choose a Tier</h3>
              {creator.tiers.map((tier, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedTier(tier)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedTier === tier 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-text-primary">{tier.name}</h4>
                        <Star className="w-4 h-4 text-accent" />
                      </div>
                      <p className="text-sm text-text-secondary mb-2">{tier.description}</p>
                      <div className="flex items-center gap-1 text-xs text-accent">
                        <Gift className="w-3 h-3" />
                        Includes NFT Badge
                      </div>
                    </div>
                    <div className="text-lg font-bold text-primary">${tier.price}/mo</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {isOneTime && (
            <div className="mb-6">
              <h3 className="font-semibold text-text-primary mb-3">Custom Amount</h3>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">$</span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
          )}

          {selectedAmount > 0 && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-text-primary">
                  {isOneTime ? 'Donation Amount' : 'Monthly Subscription'}
                </span>
                <span className="font-bold text-primary text-lg">
                  ${selectedAmount.toFixed(2)}{!isOneTime && '/month'}
                </span>
              </div>
              {!isOneTime && selectedTier && (
                <div className="flex items-center gap-1 text-sm text-accent mt-2">
                  <Gift className="w-3 h-3" />
                  You'll receive the "{selectedTier.name}" NFT badge
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleSupport}
            disabled={selectedAmount === 0 || processing}
            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                <Heart className="w-4 h-4" />
                {isOneTime ? 'Send Donation' : 'Start Subscription'}
              </>
            )}
          </button>
          
          <p className="text-xs text-text-secondary text-center mt-4">
            Payments are processed securely on the blockchain. You'll need to connect your wallet to complete the transaction.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SupportModal;