import React from 'react';
import { Heart, Users, Star } from 'lucide-react';

const CreatorCard = ({ creator, onSupport }) => {
  return (
    <div className="card hover:shadow-xl transition-all duration-300 group">
      <div className="relative mb-4">
        <img 
          src={creator.profileImage} 
          alt={creator.name}
          className="w-20 h-20 rounded-full object-cover mx-auto"
        />
        <div className="absolute -top-2 -right-2 bg-accent text-white text-xs px-2 py-1 rounded-full">
          {creator.category}
        </div>
      </div>
      
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold text-text-primary mb-2">{creator.name}</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{creator.bio}</p>
      </div>
      
      <div className="flex justify-between items-center mb-4 text-sm">
        <div className="flex items-center gap-1 text-text-secondary">
          <Users className="w-4 h-4" />
          {creator.supporterCount} supporters
        </div>
        <div className="flex items-center gap-1 text-accent font-medium">
          <Heart className="w-4 h-4" />
          ${creator.monthlySupport}/month
        </div>
      </div>
      
      <div className="space-y-2 mb-6">
        <div className="text-sm font-medium text-text-primary mb-2">Support Tiers:</div>
        {creator.tiers.slice(0, 2).map((tier, index) => (
          <div key={index} className="flex justify-between items-center text-sm">
            <span className="text-text-secondary">{tier.name}</span>
            <span className="font-medium text-primary">${tier.price}/mo</span>
          </div>
        ))}
        {creator.tiers.length > 2 && (
          <div className="text-xs text-text-secondary">+{creator.tiers.length - 2} more tiers</div>
        )}
      </div>
      
      <button 
        onClick={onSupport}
        className="w-full btn-primary flex items-center justify-center gap-2 group-hover:bg-primary/90"
      >
        <Heart className="w-4 h-4" />
        Support Creator
      </button>
    </div>
  );
};

export default CreatorCard;