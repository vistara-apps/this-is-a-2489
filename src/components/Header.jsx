import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap } from 'lucide-react';

const Header = ({ onGetStarted }) => {
  return (
    <header className="bg-surface/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">CreatorFuel</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              How it Works
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Creators
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Supporters
            </a>
          </nav>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={onGetStarted}
              className="btn-primary text-sm md:text-base"
            >
              Get Started
            </button>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;