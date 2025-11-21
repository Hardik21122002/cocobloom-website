import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Clock, MapPin } from "lucide-react";

export default function Shipping() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 gradient-text">Shipping Information</h1>
            <p className="text-lg text-muted-foreground">
              Learn about our shipping policies and delivery options
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  Shipping Methods
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Standard Shipping</h3>
                  <p className="text-muted-foreground">
                    Delivery within 5-7 business days. Available for all orders.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Express Shipping</h3>
                  <p className="text-muted-foreground">
                    Delivery within 2-3 business days. Additional charges apply.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Packaging
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All products are carefully packaged to ensure they arrive fresh and in perfect condition. 
                  We use eco-friendly packaging materials whenever possible.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Processing Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Orders are typically processed within 1-2 business days. You will receive a tracking 
                  number once your order has been shipped.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Delivery Areas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We currently ship to all major cities and towns. Remote areas may require additional 
                  delivery time. Please contact us if you have questions about delivery to your location.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
