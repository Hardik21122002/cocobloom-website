import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/currency";

export function FloatingCartButton() {
  const { getItemCount, getTotal } = useCart();
  const itemCount = getItemCount();
  const totalPrice = getTotal();

  if (itemCount === 0) return null;

  return (
    <Link to="/cart">
      <Button
        size="lg"
        className="fixed bottom-6 right-6 z-40 shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full h-16 px-6 gap-3 animate-in slide-in-from-bottom-4"
      >
        <div className="relative">
          <ShoppingCart className="h-6 w-6" />
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {itemCount}
          </Badge>
        </div>
        <div className="flex flex-col items-start">
          <span className="text-xs opacity-90">View Cart</span>
          <span className="text-sm font-bold">{formatPrice(totalPrice)}</span>
        </div>
      </Button>
    </Link>
  );
}
