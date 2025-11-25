import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getFarmBySlug, getProducts } from "@/db/api";
import { useCart } from "@/hooks/useCart";
import type { Farm, Product } from "@/types/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, CheckCircle, Leaf, ArrowLeft, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { addToWishlist } from "@/db/api";
import { formatPrice } from "@/lib/currency";

export default function FarmDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const { addItem } = useCart();
  const [farm, setFarm] = useState<Farm | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadFarmData();
    }
  }, [slug]);

  const loadFarmData = async () => {
    try {
      setLoading(true);
      const farmData = await getFarmBySlug(slug!);
      
      if (!farmData) {
        toast.error("Farm not found");
        return;
      }

      setFarm(farmData);

      const productsData = await getProducts({});
      const farmProducts = productsData.filter(p => p.farm_id === farmData.id && p.active);
      setProducts(farmProducts);
    } catch (error) {
      console.error("Error loading farm:", error);
      toast.error("Failed to load farm details");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = async (product: Product) => {
    if (!user) {
      toast.error("Please login to add items to wishlist");
      return;
    }
    
    try {
      await addToWishlist(user.id, product.id);
      toast.success(`${product.name} added to wishlist!`);
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      toast.error("Failed to add to wishlist");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-12 w-48 mb-8 bg-muted" />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-1">
              <Skeleton className="h-96 w-full bg-muted" />
            </div>
            <div className="xl:col-span-2">
              <Skeleton className="h-64 w-full bg-muted" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!farm) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <Leaf className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Farm Not Found</h2>
          <p className="text-muted-foreground mb-6">The farm you're looking for doesn't exist.</p>
          <Link to="/farms">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Farms
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/farms">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Farms
          </Button>
        </Link>

        {/* Farm Header */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
          {/* Farm Image */}
          <div className="xl:col-span-1">
            <Card className="overflow-hidden">
              <div className="relative h-96 bg-muted">
                {farm.cover_image_url || farm.image_url ? (
                  <img
                    src={farm.cover_image_url || farm.image_url || ""}
                    alt={farm.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                    <Leaf className="w-24 h-24 text-primary/40" />
                  </div>
                )}
                {farm.certifications && farm.certifications.length > 0 && (
                  <Badge className="absolute top-4 right-4 bg-success text-white">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    {farm.certifications[0]}
                  </Badge>
                )}
              </div>
            </Card>
          </div>

          {/* Farm Info */}
          <div className="xl:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl mb-2">{farm.name}</CardTitle>
                    {farm.location && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{farm.location}{farm.country ? `, ${farm.country}` : ""}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Description */}
                {farm.description && (
                  <div>
                    <h3 className="font-semibold mb-2">About This Farm</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {farm.description}
                    </p>
                  </div>
                )}

                {/* Farm Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Minimum Order</h4>
                    <p className="text-lg font-semibold">{farm.minimum_order_kg} kg</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Price per kg</h4>
                    <p className="text-lg font-semibold">{formatPrice(farm.price_per_kg)}</p>
                  </div>
                  {farm.certifications && farm.certifications.length > 0 && (
                    <div className="md:col-span-2">
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Certifications</h4>
                      <div className="flex flex-wrap gap-2">
                        {farm.certifications.map((cert, idx) => (
                          <Badge key={idx} variant="outline" className="text-success border-success">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {farm.established_year && (
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Established</h4>
                      <p className="text-lg font-semibold">{farm.established_year}</p>
                    </div>
                  )}
                  {farm.farm_size_hectares && (
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Farm Size</h4>
                      <p className="text-lg font-semibold">{farm.farm_size_hectares} hectares</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Products Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-1">Products from {farm.name}</h2>
              <p className="text-muted-foreground">
                {products.length === 0 
                  ? "No products available from this farm yet" 
                  : `${products.length} product${products.length !== 1 ? 's' : ''} available`}
              </p>
            </div>
          </div>

          {products.length === 0 ? (
            <Card className="p-12">
              <div className="text-center">
                <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Products Yet</h3>
                <p className="text-muted-foreground mb-6">
                  This farm hasn't listed any products yet. Check back soon!
                </p>
                <Link to="/products">
                  <Button>Browse All Products</Button>
                </Link>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
                  <div className="relative h-48 bg-muted overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                        <Leaf className="w-16 h-16 text-primary/30" />
                      </div>
                    )}
                    {product.featured && (
                      <Badge className="absolute top-2 right-2 bg-primary">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <Link to={`/products/${product.slug}`}>
                      <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    {product.description && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {product.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-bold text-primary">
                        {formatPrice(product.price)}
                      </span>
                      {product.size && (
                        <span className="text-sm text-muted-foreground">
                          {product.size}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleAddToCart(product)}
                        className="flex-1"
                        size="sm"
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        Add to Cart
                      </Button>
                      <Button
                        onClick={() => handleAddToWishlist(product)}
                        variant="outline"
                        size="sm"
                      >
                        ♥
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
