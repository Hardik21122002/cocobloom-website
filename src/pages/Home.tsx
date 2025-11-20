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
import { ArrowRight, Leaf, Shield, Truck, Award, Users, Heart, Star, TrendingUp, Package } from "lucide-react";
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
      const products = await getProducts({ featured: true, limit: 8 });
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

  const categories = [
    { name: "Fresh Coconuts", icon: "🥥", color: "glass-primary", gradient: "gradient-primary" },
    { name: "Coconut Oil", icon: "🫗", color: "glass-secondary", gradient: "gradient-secondary" },
    { name: "Coconut Water", icon: "🥤", color: "glass-accent", gradient: "gradient-accent" },
    { name: "Dried Products", icon: "🌰", color: "glass-success", gradient: "gradient-success" },
  ];

  const stats = [
    { value: "10K+", label: "Happy Customers", icon: Users, color: "text-primary" },
    { value: "500+", label: "Products Sold", icon: Package, color: "text-secondary" },
    { value: "4.9", label: "Average Rating", icon: Star, color: "text-accent" },
    { value: "100%", label: "Organic", icon: Leaf, color: "text-success" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Health Enthusiast",
      content: "The quality of coconuts from Krishna's Grove is exceptional! Fresh, organic, and delivered right to my door.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Michael Chen",
      role: "Chef",
      content: "As a professional chef, I demand the best ingredients. These coconuts never disappoint - perfect for my recipes!",
      rating: 5,
      avatar: "MC"
    },
    {
      name: "Priya Sharma",
      role: "Wellness Coach",
      content: "I recommend Krishna's Grove to all my clients. Their commitment to organic farming and sustainability is admirable.",
      rating: 5,
      avatar: "PS"
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Stats Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 gradient-animated opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="border-none shadow-soft hover-lift glass-card text-center">
                <CardContent className="pt-8 pb-6">
                  <stat.icon className={`h-10 w-10 mx-auto mb-4 ${stat.color}`} />
                  <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 gradient-mesh relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-4">
              <span className="gradient-text">Why Choose Us</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the difference with our premium organic coconuts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-none shadow-soft hover-lift glass-primary group">
              <CardContent className="pt-10 pb-8 text-center">
                <div className="w-20 h-20 gradient-success rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-secondary group-hover:scale-110 transition-transform">
                  <Leaf className="h-10 w-10 text-success-foreground" />
                </div>
                <h3 className="font-bold text-2xl mb-4 gradient-text-success">100% Organic</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Certified organic coconuts grown without chemicals, pesticides, or artificial fertilizers
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-secondary group">
              <CardContent className="pt-10 pb-8 text-center">
                <div className="w-20 h-20 gradient-accent rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-accent group-hover:scale-110 transition-transform">
                  <Shield className="h-10 w-10 text-accent-foreground" />
                </div>
                <h3 className="font-bold text-2xl mb-4 gradient-text">Premium Quality</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every coconut undergoes strict quality checks to ensure you receive only the finest products
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-accent group">
              <CardContent className="pt-10 pb-8 text-center">
                <div className="w-20 h-20 gradient-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-primary group-hover:scale-110 transition-transform">
                  <Truck className="h-10 w-10 text-secondary-foreground" />
                </div>
                <h3 className="font-bold text-2xl mb-4 gradient-text-secondary">Fast Delivery</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Quick and reliable shipping ensures your coconuts arrive fresh at your doorstep
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-success group">
              <CardContent className="pt-10 pb-8 text-center">
                <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-primary group-hover:scale-110 transition-transform">
                  <Award className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-2xl mb-4 gradient-text">Award Winning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Recognized for excellence in sustainable farming and premium quality products
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-primary group">
              <CardContent className="pt-10 pb-8 text-center">
                <div className="w-20 h-20 gradient-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-secondary group-hover:scale-110 transition-transform">
                  <Heart className="h-10 w-10 text-secondary-foreground" />
                </div>
                <h3 className="font-bold text-2xl mb-4 gradient-text-secondary">Sustainable</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Committed to eco-friendly practices that protect our planet for future generations
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-secondary group">
              <CardContent className="pt-10 pb-8 text-center">
                <div className="w-20 h-20 gradient-accent rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-accent group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-10 w-10 text-accent-foreground" />
                </div>
                <h3 className="font-bold text-2xl mb-4 gradient-text">Health Benefits</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Rich in nutrients, vitamins, and minerals that support your overall health and wellness
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-4">
              <span className="gradient-text-secondary">Shop by Category</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our wide range of premium coconut products
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {categories.map((category, index) => (
              <Link key={index} to="/products">
                <Card className={`border-none shadow-soft hover-lift ${category.color} group cursor-pointer`}>
                  <CardContent className="pt-10 pb-8 text-center">
                    <div className={`text-6xl mb-4 group-hover:scale-125 transition-transform`}>
                      {category.icon}
                    </div>
                    <h3 className="font-bold text-lg">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 gradient-mesh relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Products</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked selection of our finest organic coconuts and products
            </p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="border-none shadow-soft glass-card">
                  <div className="aspect-square bg-muted animate-pulse"></div>
                  <CardContent className="p-4 space-y-3">
                    <div className="h-4 bg-muted rounded animate-pulse"></div>
                    <div className="h-3 bg-muted rounded animate-pulse w-2/3"></div>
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
            <Button asChild size="lg" className="gradient-primary border-none shadow-lg hover:shadow-glow-primary">
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-4">
              <span className="gradient-text-success">What Our Customers Say</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-soft hover-lift glass-card">
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full gradient-animated flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 gradient-animated relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl xl:text-5xl font-bold mb-6 text-primary-foreground">
              Join Our Community
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Subscribe to our newsletter for exclusive offers, health tips, and delicious coconut recipes!
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={subscribing}
                className="flex-1 h-14 glass-card border-none text-foreground placeholder:text-muted-foreground"
              />
              <Button 
                type="submit" 
                size="lg" 
                disabled={subscribing}
                className="h-14 px-8 bg-background text-foreground hover:bg-background/90 shadow-lg"
              >
                {subscribing ? "Subscribing..." : "Subscribe"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
            <p className="text-sm text-primary-foreground/70 mt-6">
              Join 10,000+ subscribers. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
