import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product/ProductCard";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { getProducts, subscribeToNewsletter } from "@/db/api";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/contexts/AuthContext";
import { addToWishlist } from "@/db/api";
import { toast } from "sonner";
import { ArrowRight, Leaf, Shield, Truck } from "lucide-react";
import type { Product } from "@/types/types";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const { addItem } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const products = await getProducts({ featured: true, limit: 4 });
      setFeaturedProducts(products);
    } catch (error) {
      console.error("Error loading products:", error);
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
      toast.error("Failed to add to wishlist");
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribing(true);

    try {
      await subscribeToNewsletter(email);
      toast.success("Successfully subscribed to newsletter!");
      setEmail("");
    } catch (error: any) {
      if (error.message?.includes("duplicate")) {
        toast.error("This email is already subscribed");
      } else {
        toast.error("Failed to subscribe");
      }
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div className="flex flex-col">
      <HeroCarousel />

      <section className="py-20 gradient-mesh relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-none shadow-soft hover-lift glass-primary">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 gradient-success rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-glow-secondary">
                  <Leaf className="h-8 w-8 text-success-foreground" />
                </div>
                <h3 className="font-bold text-xl mb-3 gradient-text-success">100% Natural</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pure coconut products with no artificial additives or preservatives
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft hover-lift glass-secondary">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-glow-accent">
                  <Shield className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="font-bold text-xl mb-3 gradient-text">Quality Assured</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Rigorous quality control ensures premium products every time
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft hover-lift glass-accent">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-glow-primary">
                  <Truck className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="font-bold text-xl mb-3 gradient-text-secondary">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Quick and reliable shipping to bring freshness to your door
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Products</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of premium coconut products
            </p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="aspect-square bg-muted" />
                  <CardContent className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded" />
                    <div className="h-3 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Farm Direct Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/10 via-background to-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
            <div className="order-2 xl:order-1">
              <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full mb-6">
                <Leaf className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-secondary">New Program</span>
              </div>
              <h2 className="text-4xl xl:text-5xl font-bold mb-6">
                Fresh Coconuts Directly from Farms
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Connect with certified organic coconut farms and order fresh coconuts in bulk. 
                Support sustainable farming while enjoying premium quality at wholesale prices.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg mt-1">
                    <Shield className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Certified Organic Farms</h3>
                    <p className="text-sm text-muted-foreground">
                      All farms are certified and follow sustainable practices
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg mt-1">
                    <Truck className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Direct Delivery</h3>
                    <p className="text-sm text-muted-foreground">
                      Fresh coconuts harvested on order and delivered to your door
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg mt-1">
                    <Leaf className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Wholesale Prices</h3>
                    <p className="text-sm text-muted-foreground">
                      Get the best prices by ordering directly from the source
                    </p>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="group">
                <Link to="/farms">
                  Explore Farms
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <div className="order-1 xl:order-2">
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://miaoda-site-img.s3cdn.medo.dev/images/5b2e6576-f1e0-4e29-b1a3-b7856053138b.jpg"
                    alt="Coconut Farm"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-background p-6 rounded-xl shadow-xl border max-w-xs">
                  <p className="text-sm text-muted-foreground mb-2">Starting from</p>
                  <p className="text-3xl font-bold text-primary">$3.20<span className="text-lg text-muted-foreground">/kg</span></p>
                  <p className="text-sm text-muted-foreground mt-1">Minimum 10kg order</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">Our Story</h2>
            <p className="text-lg mb-6 opacity-90">
              At Thenga Coco, we're passionate about bringing you the finest coconut products. 
              Sourced sustainably from trusted farms, our products embody our commitment to 
              quality, health, and environmental responsibility.
            </p>
            <Button asChild variant="secondary" size="lg">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter for exclusive offers and coconut wellness tips
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={subscribing}
                className="flex-1"
              />
              <Button type="submit" disabled={subscribing}>
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
