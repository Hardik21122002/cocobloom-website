import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";
import { getWishlistItems, removeFromWishlist } from "@/db/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/currency";
import type { WishlistItemWithProduct } from "@/types/types";

export default function Wishlist() {
  const { user } = useAuth();
  const { addItem } = useCart();
  const [items, setItems] = useState<WishlistItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadWishlist();
    }
  }, [user]);

  const loadWishlist = async () => {
    if (!user) return;
    try {
      const data = await getWishlistItems(user.id);
      setItems(data);
    } catch (error) {
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await removeFromWishlist(id);
      setItems(items.filter((item) => item.id !== id));
      toast.success("Removed from wishlist");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const handleAddToCart = (item: WishlistItemWithProduct) => {
    addItem(item.product);
    toast.success(`${item.product.name} added to cart!`);
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-12 pb-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">
              Save your favorite products for later!
            </p>
            <Button asChild>
              <Link to="/products">Browse Products</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <Card key={item.id}>
            <Link to={`/products/${item.product.slug}`}>
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={item.product.image_url || "/placeholder-product.jpg"}
                  alt={item.product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
            </Link>
            <CardContent className="p-4">
              <Link to={`/products/${item.product.slug}`}>
                <h3 className="font-semibold mb-1 hover:text-primary transition-colors">
                  {item.product.name}
                </h3>
              </Link>
              <p className="text-2xl font-bold text-primary mb-4">
                {formatPrice(item.product.price)}
              </p>
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={() => handleAddToCart(item)}
                  disabled={item.product.stock === 0}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleRemove(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
