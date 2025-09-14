import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CreatorGrid from './components/CreatorGrid';
import CreatorOnboarding from './components/CreatorOnboarding';
import SupportModal from './components/SupportModal';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [showSupportModal, setShowSupportModal] = useState(false);

  const handleGetStarted = () => {
    setShowOnboarding(true);
  };

  const handleSupportCreator = (creator) => {
    setSelectedCreator(creator);
    setShowSupportModal(true);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header onGetStarted={handleGetStarted} />
      
      {!showOnboarding ? (
        <>
          <Hero onGetStarted={handleGetStarted} />
          <CreatorGrid onSupportCreator={handleSupportCreator} />
        </>
      ) : (
        <CreatorOnboarding onComplete={() => setShowOnboarding(false)} />
      )}

      {showSupportModal && (
        <SupportModal 
          creator={selectedCreator}
          onClose={() => setShowSupportModal(false)}
        />
      )}
    </div>
  );
}

export default App;