import React from 'react';

const AnimatedPath = () => {
  return (
    <div className="absolute inset-0 z-0">
      <svg 
        className="w-full h-full" 
        viewBox="0 0 400 400" 
        fill="none"
      >
        <path
          className="dotted-path animate-pulse-slow"
          d="M50 100 Q 200 50 350 150 Q 300 250 150 300 Q 100 350 250 380"
        />
        
        {/* Floating circles */}
        <circle cx="100" cy="120" r="4" fill="hsl(240 100% 50%)" className="animate-float">
          <animate attributeName="cy" values="120;110;120" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="300" cy="180" r="6" fill="hsl(190 80% 50%)" className="animate-float">
          <animate attributeName="cy" values="180;170;180" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="200" cy="280" r="3" fill="hsl(240 100% 50%)" className="animate-float">
          <animate attributeName="cy" values="280;270;280" dur="2.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

export default AnimatedPath;