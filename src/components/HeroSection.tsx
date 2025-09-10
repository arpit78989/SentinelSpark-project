import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, MapPin, Link } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Learn More
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">About HerbTrace Blockchain Platform</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Revolutionary Ayurvedic Supply Chain</h3>
                  <p className="text-muted-foreground">
                    HerbTrace leverages cutting-edge blockchain technology to create an immutable, transparent, and trustworthy supply chain for Ayurvedic herbs and medicines. From the moment herbs are harvested to their final formulation, every step is recorded on the blockchain.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-3">Key Benefits</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>Complete Transparency:</strong> Track every herb from farm to pharmacy</li>
                    <li>• <strong>Quality Assurance:</strong> Verify authenticity and prevent counterfeiting</li>
                    <li>• <strong>Farmer Empowerment:</strong> Direct connection between farmers and manufacturers</li>
                    <li>• <strong>Consumer Trust:</strong> QR code verification for end consumers</li>
                    <li>• <strong>Regulatory Compliance:</strong> Meet international quality standards</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-3">How It Works</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold">1. Farmer Registration</h4>
                      <p className="text-sm text-muted-foreground">Farmers register their herbs with GPS coordinates and quality certificates</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold">2. Blockchain Recording</h4>
                      <p className="text-sm text-muted-foreground">Every transaction is recorded immutably on the blockchain</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold">3. Manufacturing Process</h4>
                      <p className="text-sm text-muted-foreground">Manufacturers add processing details and quality checks</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold">4. Consumer Verification</h4>
                      <p className="text-sm text-muted-foreground">End consumers can verify product authenticity via QR codes</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-3">Technology Stack</h3>
                  <p className="text-muted-foreground">
                    Built on Ethereum blockchain with smart contracts for automated verification, 
                    GPS integration for location tracking, and secure QR code generation for consumer verification.
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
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