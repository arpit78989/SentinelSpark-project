import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Shield, QrCode, CheckCircle, AlertTriangle, MapPin, Calendar, User, Factory } from "lucide-react";
import { useState } from "react";

interface ProductInfo {
  productName: string;
  manufacturer: string;
  batchNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  composition: string[];
  certifications: string[];
  isAuthentic: boolean;
  supplyChain: {
    farmer: string;
    location: string;
    collectionDate: string;
    quality: string;
  }[];
}

const VerificationInterface = () => {
  const [qrCode, setQrCode] = useState("");
  const [productInfo, setProductInfo] = useState<ProductInfo | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    setIsVerifying(true);
    
    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock product data
    const mockProduct: ProductInfo = {
      productName: "Ayur Immunity Booster Churna",
      manufacturer: "Ayur Pharma Pvt Ltd",
      batchNumber: "AP2024-IB-001",
      manufacturingDate: "2024-01-18",
      expiryDate: "2026-01-18",
      composition: [
        "Turmeric (Curcuma longa) - 40%",
        "Neem (Azadirachta indica) - 30%",
        "Ashwagandha (Withania somnifera) - 30%"
      ],
      certifications: ["Organic Certified", "GMP Compliant", "AYUSH Approved"],
      isAuthentic: true,
      supplyChain: [
        {
          farmer: "Raj Kumar (ID: FK001)",
          location: "Rajasthan, India",
          collectionDate: "2024-01-15",
          quality: "Premium"
        },
        {
          farmer: "Sita Devi (ID: FK002)",
          location: "Gujarat, India", 
          collectionDate: "2024-01-14",
          quality: "Standard"
        },
        {
          farmer: "Ram Singh (ID: FK003)",
          location: "Madhya Pradesh, India",
          collectionDate: "2024-01-13", 
          quality: "Premium"
        }
      ]
    };
    
    setProductInfo(mockProduct);
    setIsVerifying(false);
  };

  const handleScanQR = () => {
    // In real app, this would open camera
    setQrCode("AY2024001578");
    setTimeout(() => handleVerify(), 100);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Product Verification</h1>
        <p className="text-muted-foreground">Verify the authenticity of your Ayurvedic products</p>
      </div>

      {/* Verification Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Verify Product Authenticity
          </CardTitle>
          <CardDescription>Scan QR code or enter product code manually</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Input
              placeholder="Enter product code (e.g., AY2024001578)"
              value={qrCode}
              onChange={(e) => setQrCode(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleVerify} disabled={!qrCode || isVerifying}>
              {isVerifying ? "Verifying..." : "Verify"}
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

      {/* Verification Results */}
      {productInfo && (
        <div className="space-y-6">
          {/* Authenticity Status */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-4">
                {productInfo.isAuthentic ? (
                  <>
                    <CheckCircle className="h-12 w-12 text-success" />
                    <div>
                      <h2 className="text-2xl font-bold text-success">Product Verified</h2>
                      <p className="text-muted-foreground">This is an authentic Ayurvedic product</p>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-12 w-12 text-destructive" />
                    <div>
                      <h2 className="text-2xl font-bold text-destructive">Verification Failed</h2>
                      <p className="text-muted-foreground">This product could not be verified</p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Product Details */}
          <Card>
            <CardHeader>
              <CardTitle>Product Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Product Name</Label>
                  <p className="font-semibold">{productInfo.productName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Manufacturer</Label>
                  <p className="font-semibold">{productInfo.manufacturer}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Batch Number</Label>
                  <p className="font-semibold">{productInfo.batchNumber}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Manufacturing Date</Label>
                  <p className="font-semibold">{productInfo.manufacturingDate}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Expiry Date</Label>
                  <p className="font-semibold">{productInfo.expiryDate}</p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-muted-foreground mb-2 block">Certifications</Label>
                <div className="flex flex-wrap gap-2">
                  {productInfo.certifications.map((cert, index) => (
                    <Badge key={index} variant="secondary">{cert}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-muted-foreground mb-2 block">Composition</Label>
                <ul className="space-y-1">
                  {productInfo.composition.map((ingredient, index) => (
                    <li key={index} className="text-sm">{ingredient}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Supply Chain Details */}
          <Card>
            <CardHeader>
              <CardTitle>Supply Chain Traceability</CardTitle>
              <CardDescription>Complete journey from farm to product</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productInfo.supplyChain.map((step, index) => (
                  <div key={index} className="flex gap-4 p-4 border rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">Herb Collection #{index + 1}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span>{step.farmer}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{step.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{step.collectionDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={step.quality === 'Premium' ? 'default' : 'secondary'}>
                            {step.quality}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);

export default VerificationInterface;