import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, AlertCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";
import { createRazorpayOrder } from "@/db/api";

interface StatusCheck {
  name: string;
  status: 'checking' | 'success' | 'error' | 'warning';
  message: string;
}

export default function SystemStatus() {
  const { user } = useAuth();
  const { items } = useCart();
  const [checks, setChecks] = useState<StatusCheck[]>([
    { name: 'Razorpay Script', status: 'checking', message: 'Checking...' },
    { name: 'User Authentication', status: 'checking', message: 'Checking...' },
    { name: 'Cart Items', status: 'checking', message: 'Checking...' },
    { name: 'Razorpay API Keys', status: 'checking', message: 'Checking...' },
  ]);

  useEffect(() => {
    runChecks();
  }, [user, items]);

  const runChecks = async () => {
    const newChecks: StatusCheck[] = [];

    // Check 1: Razorpay Script
    if (typeof (window as any).Razorpay !== 'undefined') {
      newChecks.push({
        name: 'Razorpay Script',
        status: 'success',
        message: 'Razorpay checkout script loaded successfully',
      });
    } else {
      newChecks.push({
        name: 'Razorpay Script',
        status: 'error',
        message: 'Razorpay script not loaded. Refresh the page.',
      });
    }

    // Check 2: User Authentication
    if (user) {
      newChecks.push({
        name: 'User Authentication',
        status: 'success',
        message: `Logged in as ${user.email}`,
      });
    } else {
      newChecks.push({
        name: 'User Authentication',
        status: 'warning',
        message: 'Not logged in. Login required for checkout.',
      });
    }

    // Check 3: Cart Items
    if (items.length > 0) {
      newChecks.push({
        name: 'Cart Items',
        status: 'success',
        message: `${items.length} item(s) in cart`,
      });
    } else {
      newChecks.push({
        name: 'Cart Items',
        status: 'warning',
        message: 'Cart is empty. Add items to test checkout.',
      });
    }

    // Check 4: Razorpay API Keys
    if (user && items.length > 0) {
      try {
        const testItems = [{
          name: 'Test Product',
          price: 1,
          quantity: 1,
          image_url: '',
          product_id: 'test',
        }];
        
        await createRazorpayOrder(testItems, 'INR');
        
        newChecks.push({
          name: 'Razorpay API Keys',
          status: 'success',
          message: 'API keys configured correctly',
        });
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        
        if (errorMsg.includes('placeholder')) {
          newChecks.push({
            name: 'Razorpay API Keys',
            status: 'error',
            message: 'Placeholder keys detected. Add actual Razorpay keys.',
          });
        } else if (errorMsg.includes('not configured')) {
          newChecks.push({
            name: 'Razorpay API Keys',
            status: 'error',
            message: 'API keys not configured in Supabase Edge Functions.',
          });
        } else {
          newChecks.push({
            name: 'Razorpay API Keys',
            status: 'error',
            message: `Error: ${errorMsg}`,
          });
        }
      }
    } else {
      newChecks.push({
        name: 'Razorpay API Keys',
        status: 'warning',
        message: 'Login and add items to cart to test API keys',
      });
    }

    setChecks(newChecks);
  };

  const getStatusIcon = (status: StatusCheck['status']) => {
    switch (status) {
      case 'checking':
        return <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-secondary" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-destructive" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    }
  };

  const allSuccess = checks.every(check => check.status === 'success');
  const hasErrors = checks.some(check => check.status === 'error');

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>System Status Check</CardTitle>
          <p className="text-sm text-muted-foreground">
            Verify that all components are working correctly
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {checks.map((check, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
              <div className="mt-0.5">{getStatusIcon(check.status)}</div>
              <div className="flex-1">
                <p className="font-medium">{check.name}</p>
                <p className="text-sm text-muted-foreground">{check.message}</p>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t">
            {allSuccess && (
              <div className="p-4 bg-secondary/10 rounded-lg">
                <p className="font-medium text-secondary">✅ All Systems Operational</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your checkout flow should work correctly. Try adding items to cart and proceeding to checkout.
                </p>
              </div>
            )}

            {hasErrors && (
              <div className="p-4 bg-destructive/10 rounded-lg">
                <p className="font-medium text-destructive">❌ Issues Detected</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Please fix the errors above before attempting checkout.
                </p>
                <div className="mt-3 space-y-2">
                  <p className="text-sm font-medium">Quick Fixes:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• If Razorpay script not loaded: Refresh the page</li>
                    <li>• If API keys issue: Add actual keys from Razorpay Dashboard to Supabase</li>
                    <li>• If not logged in: Login first</li>
                    <li>• If cart empty: Add products to cart</li>
                  </ul>
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-4">
              <Button onClick={runChecks} variant="outline">
                Recheck Status
              </Button>
              <Button asChild variant="outline">
                <a href="/CHECKOUT_DEBUG.md" target="_blank">
                  View Debug Guide
                </a>
              </Button>
            </div>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm font-medium mb-2">Need Help?</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>📄 <a href="/QUICK_START.md" className="text-primary hover:underline">Quick Start Guide</a></li>
              <li>📄 <a href="/TROUBLESHOOTING.md" className="text-primary hover:underline">Troubleshooting Guide</a></li>
              <li>📄 <a href="/RAZORPAY_SETUP.md" className="text-primary hover:underline">Razorpay Setup Guide</a></li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
