import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getOrderByRazorpayOrderId } from "@/db/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/currency";
import type { Order } from "@/types/types";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const orderId = searchParams.get("order_id");

  useEffect(() => {
    if (orderId) {
      loadOrder();
    }
  }, [orderId]);

  const loadOrder = async () => {
    try {
      const orderData = await getOrderByRazorpayOrderId(orderId!);
      setOrder(orderData);
    } catch (error) {
      console.error("Error loading order:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-12 pb-12">
            <Loader2 className="h-16 w-16 mx-auto mb-4 animate-spin text-primary" />
            <h2 className="text-2xl font-bold mb-2">Loading Order...</h2>
            <p className="text-muted-foreground">Please wait</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-md mx-auto text-center">
        <CardContent className="pt-12 pb-12">
          <CheckCircle className="h-16 w-16 mx-auto mb-4 text-secondary" />
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you for your order. We'll send you a confirmation email shortly.
          </p>
          
          {order && (
            <div className="mb-6 text-left bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Order Details</p>
              <p className="font-semibold">Order ID: {order.id.slice(0, 8)}</p>
              <p className="font-semibold">Total: {formatPrice(order.total_amount)}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {order.items.length} item(s)
              </p>
            </div>
          )}
          
          <div className="flex flex-col gap-2">
            <Button asChild>
              <Link to="/orders">View Orders</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
