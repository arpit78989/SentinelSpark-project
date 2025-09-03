import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Factory, FlaskConical, Package, QrCode, Upload, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface HerbBatch {
  id: string;
  herbType: string;
  quantity: number;
  farmer: string;
  quality: string;
  collectionDate: string;
}

const ManufacturerInterface = () => {
  const [selectedBatches, setSelectedBatches] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  // Mock available herb batches
  const availableBatches: HerbBatch[] = [
    {
      id: "HB001",
      herbType: "Turmeric",
      quantity: 50,
      farmer: "Raj Kumar",
      quality: "Premium",
      collectionDate: "2024-01-15"
    },
    {
      id: "HB002",
      herbType: "Neem",
      quantity: 30,
      farmer: "Sita Devi",
      quality: "Standard",
      collectionDate: "2024-01-14"
    },
    {
      id: "HB003",
      herbType: "Ashwagandha",
      quantity: 25,
      farmer: "Ram Singh",
      quality: "Premium",
      collectionDate: "2024-01-13"
    }
  ];

  const handleBatchSelect = (batchId: string) => {
    setSelectedBatches(prev => 
      prev.includes(batchId) 
        ? prev.filter(id => id !== batchId)
        : [...prev, batchId]
    );
  };

  const handleProcessFormulation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    toast({
      title: "Formulation processed successfully",
      description: "Your Ayurvedic formulation has been recorded on the blockchain.",
    });
    
    setIsProcessing(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Manufacturer Dashboard</h1>
        <p className="text-muted-foreground">Process herbs into Ayurvedic formulations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Herb Batches */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Available Herb Batches
            </CardTitle>
            <CardDescription>Select herbs for your formulation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableBatches.map((batch) => (
              <div
                key={batch.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedBatches.includes(batch.id)
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => handleBatchSelect(batch.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{batch.herbType}</h3>
                  <Badge variant={batch.quality === 'Premium' ? 'default' : 'secondary'}>
                    {batch.quality}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Batch ID: {batch.id}</p>
                  <p>Quantity: {batch.quantity} kg</p>
                  <p>Farmer: {batch.farmer}</p>
                  <p>Collection: {batch.collectionDate}</p>
                </div>
                {selectedBatches.includes(batch.id) && (
                  <div className="mt-2 flex items-center gap-2 text-primary">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Selected</span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Formulation Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-primary" />
              Formulation Details
            </CardTitle>
            <CardDescription>Create your Ayurvedic product</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProcessFormulation} className="space-y-4">
              <div>
                <Label htmlFor="productName">Product Name</Label>
                <Input id="productName" placeholder="e.g., Immunity Booster Churna" required />
              </div>

              <div>
                <Label htmlFor="formulationType">Formulation Type</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select formulation type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="churna">Churna (Powder)</SelectItem>
                    <SelectItem value="tablet">Tablet</SelectItem>
                    <SelectItem value="capsule">Capsule</SelectItem>
                    <SelectItem value="syrup">Syrup</SelectItem>
                    <SelectItem value="oil">Oil</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="batchSize">Batch Size (units)</Label>
                <Input id="batchSize" type="number" placeholder="1000" required />
              </div>

              <div>
                <Label htmlFor="composition">Composition Details</Label>
                <Textarea 
                  id="composition" 
                  placeholder="List ingredients with ratios..." 
                  required 
                />
              </div>

              <div>
                <Label>Lab Test Reports</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">Upload test certificates</p>
                  <Button type="button" variant="outline" size="sm">
                    Choose Files
                  </Button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-primary to-forest-green hover:from-forest-green hover:to-primary"
                disabled={selectedBatches.length === 0 || isProcessing}
              >
                {isProcessing ? "Processing Formulation..." : "Process & Record on Blockchain"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Generated QR Codes */}
      {selectedBatches.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-primary" />
              Product Tracking
            </CardTitle>
            <CardDescription>QR codes will be generated for each product batch</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Selected batches: {selectedBatches.join(', ')}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Upon processing, unique QR codes will be generated for consumer verification.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ManufacturerInterface;