import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart } from "lucide-react";
import { formatPrice } from "@/lib/currency";
import type { Product } from "@/types/types";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart, onAddToWishlist }: ProductCardProps) => {
  const gradients = ['gradient-primary', 'gradient-secondary', 'gradient-accent', 'gradient-success'];
  const glassStyles = ['glass-primary', 'glass-secondary', 'glass-accent'];
  const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
  const randomGlass = glassStyles[Math.floor(Math.random() * glassStyles.length)];
  
  return (
    <Card className="group overflow-hidden hover-tilt shadow-soft border-none relative spotlight">
      <Link to={`/products/${product.slug}`}>
        <div className="aspect-square overflow-hidden bg-gradient-to-br from-muted to-muted/50 relative">
          <img
            src={product.image_url || "/placeholder-product.jpg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          {product.featured && (
            <Badge className={`absolute top-3 right-3 ${randomGradient} shadow-lg border-none pulse-glow`}>
              Featured
            </Badge>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 glass-card flex items-center justify-center backdrop-blur-md">
              <Badge variant="destructive" className="text-lg px-4 py-2 shadow-lg">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-5 space-y-3 bg-gradient-to-b from-background to-muted/20">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-bold text-lg mb-1 line-clamp-1 group-hover:gradient-text transition-all">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px] leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-2xl font-bold gradient-text">
              {formatPrice(product.price)}
            </span>
            {product.size && (
              <p className="text-xs text-muted-foreground mt-1">{product.size}</p>
            )}
          </div>
          {product.stock > 0 && product.stock < 10 && (
            <Badge className={`text-xs ${randomGlass} border-none`}>
              Only {product.stock} left
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0 flex gap-2 bg-gradient-to-t from-muted/20 to-transparent">
        <Button
          className="flex-1 shadow-lg hover:shadow-glow-primary transition-all hover:scale-105"
          onClick={() => onAddToCart?.(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => onAddToWishlist?.(product)}
          className={`${randomGlass} hover:shadow-glow-secondary transition-all border-none hover:scale-110`}
        >
          <Heart className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
