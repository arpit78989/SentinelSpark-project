import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, MapPin, Link } from "lucide-react";
import heroImage from "@/assets/hero-herbs.jpg";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Team Name */}
        <div className="mb-4">
          <span className="text-lg md:text-xl font-light text-gold-accent/80 tracking-wider uppercase">
            Presented by
          </span>
          <h2 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white via-gold-accent to-white bg-clip-text text-transparent tracking-tight">
            SENTINEL SPARK
          </h2>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Blockchain-Powered
          <span className="block bg-gradient-to-r from-gold-accent to-yellow-300 bg-clip-text text-transparent">
            Ayurvedic Herb Traceability
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
          Track every herb from collection to final Ayurvedic formulation with immutable blockchain technology. 
          Ensure authenticity, quality, and trust in traditional medicine.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-primary to-forest-green hover:from-forest-green hover:to-primary transition-all duration-300 shadow-glow"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-primary"
          >
            Learn More
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <MapPin className="h-12 w-12 text-gold-accent mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Geo-Tagged Collection</h3>
            <p className="text-gray-300">GPS tracking from point of harvest with farmer authentication</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <Link className="h-12 w-12 text-gold-accent mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Immutable Chain</h3>
            <p className="text-gray-300">Blockchain-secured supply chain with tamper-proof records</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <Shield className="h-12 w-12 text-gold-accent mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Verified Authenticity</h3>
            <p className="text-gray-300">QR code verification for consumers and healthcare providers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;