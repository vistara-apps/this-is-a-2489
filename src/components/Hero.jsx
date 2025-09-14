import React from 'react';
import { ArrowRight, Star, Users, Coins } from 'lucide-react';
import AnimatedPath from './AnimatedPath';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-text-primary leading-tight">
                Power your creativity with{' '}
                <span className="text-primary">Web3-native</span> creator support
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed">
                Create and monetize your content like never before. Connect with supporters, 
                receive donations, and reward your community with exclusive NFT badges.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onGetStarted}
                className="btn-primary flex items-center gap-2"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
              <button className="btn-outline">
                Learn More
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">1,000+</div>
                <div className="text-sm text-text-secondary">Creators</div>
              </div>
              <div className="text-center">
                <Coins className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">$50K+</div>
                <div className="text-sm text-text-secondary">Raised</div>
              </div>
              <div className="text-center">
                <Star className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">5,000+</div>
                <div className="text-sm text-text-secondary">NFT Badges</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <AnimatedPath />
            <div className="relative z-10 space-y-6">
              <div className="bg-surface rounded-xl p-6 shadow-lg border border-gray-100 animate-float">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full"></div>
                  <div>
                    <div className="font-semibold text-text-primary">Alex Creator</div>
                    <div className="text-sm text-text-secondary">Digital Artist</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-text-secondary">Monthly Support</div>
                  <div className="text-2xl font-bold text-accent">$139.99</div>
                </div>
              </div>
              
              <div className="bg-primary/10 rounded-xl p-4 border border-primary/20 ml-8">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <Star className="w-4 h-4 fill-current" />
                  New NFT Badge Earned!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;