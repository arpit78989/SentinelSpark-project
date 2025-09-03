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
      <Navigation activeView={activeView} onViewChange={setActiveView} />
      <main className="transition-all duration-300">
        {renderContent()}
      </main>
    </div>
  );
};

export default HerbTraceApp;