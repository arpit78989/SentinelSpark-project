import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { QrCode, MapPin, User, Factory, CheckCircle, Clock, Truck } from "lucide-react";
import { useState } from "react";

interface TrackingStep {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  location: string;
  status: 'completed' | 'current' | 'pending';
  actor: string;
  icon: any;
}

const TrackingInterface = () => {
  const [trackingId, setTrackingId] = useState("");
  const [trackingData, setTrackingData] = useState<TrackingStep[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTrack = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock tracking data
    const mockData: TrackingStep[] = [
      {
        id: '1',
        title: 'Herb Collection',
        description: 'Turmeric harvested by certified organic farmer',
        timestamp: '2024-01-15 08:30 AM',
        location: 'Rajasthan, India (28.6139°N, 77.2090°E)',
        status: 'completed',
        actor: 'Farmer: Raj Kumar (ID: FK001)',
        icon: User
      },
      {
        id: '2',
        title: 'Quality Inspection',
        description: 'Premium grade verification and quality testing',
        timestamp: '2024-01-15 02:15 PM',
        location: 'Local Inspection Center, Rajasthan',
        status: 'completed',
        actor: 'Inspector: Dr. Sharma (ID: QI002)',
        icon: CheckCircle
      },
      {
        id: '3',
        title: 'Processing & Cleaning',
        description: 'Traditional cleaning and drying process',
        timestamp: '2024-01-16 10:00 AM',
        location: 'Processing Unit, Jaipur',
        status: 'completed',
        actor: 'Processor: Ayur Clean Ltd',
        icon: Factory
      },
      {
        id: '4',
        title: 'Transportation',
        description: 'Shipped to manufacturing facility',
        timestamp: '2024-01-17 06:45 AM',
        location: 'In Transit to Mumbai',
        status: 'current',
        actor: 'Logistics: HerbTrans Pvt Ltd',
        icon: Truck
      },
      {
        id: '5',
        title: 'Manufacturing',
        description: 'Ayurvedic formulation preparation',
        timestamp: 'Pending',
        location: 'Mumbai Manufacturing Unit',
        status: 'pending',
        actor: 'Manufacturer: Ayur Pharma',
        icon: Factory
      }
    ];
    
    setTrackingData(mockData);
    setIsLoading(false);
  };

  const handleScanQR = () => {
    // In a real app, this would open camera for QR scanning
    setTrackingId("HT2024001578");
    setTimeout(() => handleTrack(), 100);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Track Your Herbs</h1>
        <p className="text-muted-foreground">Follow the complete supply chain journey</p>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-primary" />
            Enter Tracking Details
          </CardTitle>
          <CardDescription>Use QR code or enter tracking ID manually</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Input
              placeholder="Enter tracking ID (e.g., HT2024001578)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleTrack} disabled={!trackingId || isLoading}>
              {isLoading ? "Tracking..." : "Track"}
            </Button>
          </div>
          
          <div className="flex justify-center">
            <Button variant="outline" onClick={handleScanQR}>
              <QrCode className="h-4 w-4 mr-2" />
              Scan QR Code
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tracking Results */}
      {trackingData && (
        <Card>
          <CardHeader>
            <CardTitle>Supply Chain Journey</CardTitle>
            <CardDescription>Tracking ID: {trackingId}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {trackingData.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`p-3 rounded-full ${
                        step.status === 'completed' ? 'bg-success text-success-foreground' :
                        step.status === 'current' ? 'bg-warning text-warning-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      {index < trackingData.length - 1 && (
                        <div className={`w-0.5 h-16 mt-2 ${
                          step.status === 'completed' ? 'bg-success' : 'bg-border'
                        }`} />
                      )}
                    </div>
                    
                    <div className="flex-1 pb-8">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-foreground">{step.title}</h3>
                        <Badge variant={
                          step.status === 'completed' ? 'default' :
                          step.status === 'current' ? 'secondary' :
                          'outline'
                        }>
                          {step.status === 'completed' ? 'Completed' :
                           step.status === 'current' ? 'In Progress' :
                           'Pending'}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-2">{step.description}</p>
                      
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{step.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{step.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span>{step.actor}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TrackingInterface;