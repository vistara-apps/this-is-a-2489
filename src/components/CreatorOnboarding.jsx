import React, { useState } from 'react';
import { ArrowLeft, Plus, X } from 'lucide-react';

const CreatorOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: '',
    bio: '',
    website: '',
    category: '',
    socialLinks: []
  });
  const [tiers, setTiers] = useState([
    { name: '', description: '', price: '', nftMetadata: '' }
  ]);

  const addTier = () => {
    setTiers([...tiers, { name: '', description: '', price: '', nftMetadata: '' }]);
  };

  const removeTier = (index) => {
    setTiers(tiers.filter((_, i) => i !== index));
  };

  const updateTier = (index, field, value) => {
    const newTiers = [...tiers];
    newTiers[index][field] = value;
    setTiers(newTiers);
  };

  const handleSubmit = () => {
    // Here you would normally save to backend
    console.log('Creator Profile:', profile);
    console.log('Support Tiers:', tiers);
    onComplete();
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={onComplete}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Create Your Creator Profile</h1>
            <p className="text-text-secondary">Step {step} of 2</p>
          </div>
        </div>

        <div className="bg-surface rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          {step === 1 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Profile Information</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Creator Name *
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="Your creator name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Category *
                  </label>
                  <select
                    value={profile.category}
                    onChange={(e) => setProfile({...profile, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  >
                    <option value="">Select category</option>
                    <option value="Digital Art">Digital Art</option>
                    <option value="Music">Music</option>
                    <option value="Technology">Technology</option>
                    <option value="Writing">Writing</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Education">Education</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Bio *
                  </label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    placeholder="Tell supporters about yourself and your work..."
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={profile.website}
                    onChange={(e) => setProfile({...profile, website: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>
              
              <div className="flex justify-end pt-6">
                <button 
                  onClick={() => setStep(2)}
                  disabled={!profile.name || !profile.bio || !profile.category}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next: Setup Support Tiers
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Support Tiers</h2>
              <p className="text-text-secondary mb-8">
                Create different support levels for your community. Each tier can include NFT badges!
              </p>
              
              <div className="space-y-6">
                {tiers.map((tier, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-text-primary">
                        Tier {index + 1}
                      </h3>
                      {tiers.length > 1 && (
                        <button
                          onClick={() => removeTier(index)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Tier Name *
                        </label>
                        <input
                          type="text"
                          value={tier.name}
                          onChange={(e) => updateTier(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                          placeholder="e.g., Supporter, Fan, Patron"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Monthly Price ($) *
                        </label>
                        <input
                          type="number"
                          value={tier.price}
                          onChange={(e) => updateTier(index, 'price', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                          placeholder="5.00"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Description *
                        </label>
                        <textarea
                          value={tier.description}
                          onChange={(e) => updateTier(index, 'description', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                          placeholder="What supporters get with this tier..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addTier}
                  className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-text-secondary hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Another Tier
                </button>
              </div>
              
              <div className="flex justify-between pt-8">
                <button 
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button 
                  onClick={handleSubmit}
                  className="btn-primary"
                >
                  Create Profile
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatorOnboarding;