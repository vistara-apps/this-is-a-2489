import React from 'react';
import CreatorCard from './CreatorCard';

const mockCreators = [
  {
    id: 1,
    name: "Sarah Digital",
    bio: "Digital artist creating stunning NFT collections",
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400",
    category: "Digital Art",
    monthlySupport: 89.99,
    supporterCount: 234,
    tiers: [
      { name: "Supporter", price: 5, description: "Access to exclusive updates" },
      { name: "Fan", price: 15, description: "Monthly NFT drop + Discord access" },
      { name: "Patron", price: 50, description: "Custom art commissions" }
    ]
  },
  {
    id: 2,
    name: "Tech Mike",
    bio: "Building the future of decentralized applications",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    category: "Technology",
    monthlySupport: 156.50,
    supporterCount: 512,
    tiers: [
      { name: "Backer", price: 10, description: "Early access to tutorials" },
      { name: "Sponsor", price: 25, description: "Code reviews and mentorship" },
      { name: "Partner", price: 100, description: "1-on-1 consulting sessions" }
    ]
  },
  {
    id: 3,
    name: "Luna Music",
    bio: "Indie musician sharing the creative journey",
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    category: "Music",
    monthlySupport: 73.25,
    supporterCount: 189,
    tiers: [
      { name: "Listener", price: 8, description: "Unreleased tracks" },
      { name: "VIP", price: 20, description: "Virtual concerts + merch" },
      { name: "Producer", price: 75, description: "Collaborate on tracks" }
    ]
  }
];

const CreatorGrid = ({ onSupportCreator }) => {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Discover Amazing Creators
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Support creators you love and become part of their exclusive community
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockCreators.map((creator) => (
            <CreatorCard 
              key={creator.id} 
              creator={creator} 
              onSupport={() => onSupportCreator(creator)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreatorGrid;