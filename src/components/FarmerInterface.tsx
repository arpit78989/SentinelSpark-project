import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Camera, Leaf, CheckCircle, Upload } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const FarmerInterface = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const { toast } = useToast();

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          toast({
            title: "Location captured",
            description: "GPS coordinates have been recorded successfully.",
          });
        },
        () => {
          // Mock location for demo
          setLocation({ lat: 28.6139, lng: 77.2090 });
          toast({
            title: "Location captured (Demo)",
            description: "Using demo coordinates: New Delhi, India",
          });
        }
      );
    } else {
      // Mock location for demo
      setLocation({ lat: 28.6139, lng: 77.2090 });
      toast({
        title: "Location captured (Demo)",
        description: "Using demo coordinates: New Delhi, India",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Herb collection recorded",
      description: "Your harvest has been added to the blockchain ledger.",
    });
    
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Farmer Collection Portal</h1>
        <p className="text-muted-foreground">Record your herb harvest on the blockchain</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-primary" />
                Herb Information
              </CardTitle>
              <CardDescription>Enter details about the collected herbs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="herbType">Herb Type</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select herb type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="turmeric">Turmeric (Haldi)</SelectItem>
                    <SelectItem value="neem">Neem</SelectItem>
                    <SelectItem value="ashwagandha">Ashwagandha</SelectItem>
                    <SelectItem value="brahmi">Brahmi</SelectItem>
                    <SelectItem value="tulsi">Tulsi</SelectItem>
                    <SelectItem value="amla">Amla</SelectItem>
                    <SelectItem value="giloy">Giloy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="quantity">Quantity (kg)</Label>
                <Input id="quantity" type="number" placeholder="Enter quantity" required />
              </div>

              <div>
                <Label htmlFor="quality">Quality Grade</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select quality grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="premium">Premium (A+)</SelectItem>
                    <SelectItem value="standard">Standard (A)</SelectItem>
                    <SelectItem value="commercial">Commercial (B)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="notes">Collection Notes</Label>
                <Textarea id="notes" placeholder="Weather conditions, soil type, etc." />
              </div>
            </CardContent>
          </Card>

          {/* Location & Photos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Location & Documentation
              </CardTitle>
              <CardDescription>Geo-tag your collection and add photos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Button 
                  type="button" 
                  onClick={handleGetLocation}
                  className="w-full"
                  variant={location ? "outline" : "default"}
                >
                  {location ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Location Captured
                    </>
                  ) : (
                    <>
                      <MapPin className="h-4 w-4 mr-2" />
                      Capture GPS Location
                    </>
                  )}
                </Button>
                {location && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                  </p>
                )}
              </div>

              <div>
                <Label>Collection Photos</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground mb-2">Upload photos of your harvest</p>
                  <Button type="button" variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Files
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="farmerName">Farmer Name</Label>
                <Input id="farmerName" placeholder="Your name" required />
              </div>

              <div>
                <Label htmlFor="farmerId">Farmer ID</Label>
                <Input id="farmerId" placeholder="Your registered farmer ID" required />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Submit Button */}
        <Card>
          <CardContent className="pt-6">
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary to-forest-green hover:from-forest-green hover:to-primary"
              disabled={isSubmitting || !location}
            >
              {isSubmitting ? "Recording on Blockchain..." : "Record Collection on Blockchain"}
            </Button>
            <p className="text-sm text-muted-foreground text-center mt-2">
              This will create an immutable record on the blockchain
            </p>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default FarmerInterface;