import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCcw, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { getSiteSettings } from "@/db/api";

export default function Returns() {
  const [contactEmail, setContactEmail] = useState("");

  useEffect(() => {
    loadContactEmail();
  }, []);

  const loadContactEmail = async () => {
    try {
      const settings = await getSiteSettings();
      const contactInfo = settings.find((s) => s.key === "contact_info");
      if (contactInfo?.value?.email) {
        setContactEmail(contactInfo.value.email);
      } else {
        const emailSetting = settings.find((s) => s.key === "contact_email");
        if (emailSetting?.value) {
          setContactEmail(typeof emailSetting.value === 'string' ? emailSetting.value : emailSetting.value);
        }
      }
    } catch (error) {
      console.error("Error loading contact email:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 gradient-text">Returns & Refunds</h1>
            <p className="text-lg text-muted-foreground">
              Our policy on returns, exchanges, and refunds
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RotateCcw className="h-5 w-5 text-primary" />
                  Return Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  We want you to be completely satisfied with your purchase. If you're not happy with 
                  your order, you can return it within 7 days of delivery for a full refund or exchange.
                </p>
                <p className="text-muted-foreground">
                  To be eligible for a return, items must be unused, in their original packaging, and 
                  in the same condition as received.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-success" />
                  Eligible for Return
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-1 flex-shrink-0" />
                    <span>Unopened products in original packaging</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-1 flex-shrink-0" />
                    <span>Damaged or defective items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-1 flex-shrink-0" />
                    <span>Wrong items delivered</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-destructive" />
                  Not Eligible for Return
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <XCircle className="h-4 w-4 text-destructive mt-1 flex-shrink-0" />
                    <span>Opened or used products</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="h-4 w-4 text-destructive mt-1 flex-shrink-0" />
                    <span>Items returned after 7 days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="h-4 w-4 text-destructive mt-1 flex-shrink-0" />
                    <span>Products without original packaging</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  How to Return
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Step 1: Contact Us</h3>
                  <p className="text-muted-foreground">
                    Email us at {contactEmail} with your order number and reason for return.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Step 2: Get Approval</h3>
                  <p className="text-muted-foreground">
                    We'll review your request and provide return instructions if approved.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Step 3: Ship Back</h3>
                  <p className="text-muted-foreground">
                    Pack the item securely and ship it back to the address provided.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Step 4: Refund Processing</h3>
                  <p className="text-muted-foreground">
                    Once we receive and inspect the return, we'll process your refund within 5-7 business days.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
