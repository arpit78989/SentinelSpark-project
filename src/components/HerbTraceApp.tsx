import { useState } from "react";
import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import FarmerInterface from "./FarmerInterface";
import TrackingInterface from "./TrackingInterface";
import ManufacturerInterface from "./ManufacturerInterface";
import VerificationInterface from "./VerificationInterface";

const HerbTraceApp = () => {
  const [activeView, setActiveView] = useState('home');

  const handleGetStarted = () => {
    setActiveView('farmer');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'farmer':
        return <FarmerInterface />;
      case 'track':
        return <TrackingInterface />;
      case 'manufacturer':
        return <ManufacturerInterface />;
      case 'verify':
        return <VerificationInterface />;
      default:
        return <HeroSection onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-sage-green/5 to-background">
      {/* Fixed Round Logo */}
      <div className="fixed top-4 left-4 z-50">
        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-elegant">
          <img 
            src="/lovable-uploads/dbf0651e-4c86-4b32-b1df-f1099ba78d56.png" 
            alt="Sentinel Spark Logo" 
            className="w-8 h-8 object-contain"
          />
        </div>
      </div>
      
      <Navigation activeView={activeView} onViewChange={setActiveView} />
      <main className="transition-all duration-300">
        {renderContent()}
      </main>
    </div>
  );
};

export default HerbTraceApp;