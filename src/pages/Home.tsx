import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
      content: "The quality of coconuts is exceptional! Fresh, organic, and delivered right to my door. Highly recommend!",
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
      content: "I recommend these products to all my clients. Their commitment to organic farming and sustainability is admirable.",
      rating: 5,
      avatar: "PS"
    },
  ];

  return (
    <div className="flex flex-col bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Stats Section with Natural Background */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="border-none shadow-soft hover-tilt glass-card text-center spotlight">
                <CardContent className="pt-8 pb-6">
                  <div className="float-animation">
                    <stat.icon className={`h-10 w-10 mx-auto mb-4 ${stat.color}`} />
                  </div>
                  <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Natural Gradient Background */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.3'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full filter blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 fade-in-up">
            <h2 className="text-4xl xl:text-6xl font-bold mb-6">
              <span className="gradient-text">Why Choose Us</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the difference with our premium organic coconuts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Leaf, title: "100% Organic", desc: "Certified organic coconuts grown without chemicals, pesticides, or artificial fertilizers", color: "success", glass: "glass-primary" },
              { icon: Shield, title: "Premium Quality", desc: "Every coconut undergoes strict quality checks to ensure you receive only the finest products", color: "accent", glass: "glass-secondary" },
              { icon: Truck, title: "Fast Delivery", desc: "Quick and reliable shipping ensures your coconuts arrive fresh at your doorstep", color: "secondary", glass: "glass-accent" },
              { icon: Award, title: "Award Winning", desc: "Recognized for excellence in sustainable farming and premium quality products", color: "primary", glass: "glass-success" },
              { icon: Heart, title: "Sustainable", desc: "Committed to eco-friendly practices that protect our planet for future generations", color: "secondary", glass: "glass-primary" },
              { icon: TrendingUp, title: "Health Benefits", desc: "Rich in nutrients, vitamins, and minerals that support your overall health and wellness", color: "accent", glass: "glass-secondary" }
            ].map((feature, index) => (
              <Card key={index} className={`border-none shadow-soft hover-tilt ${feature.glass} group spotlight scale-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="pt-10 pb-8 text-center">
                  <div className={`w-20 h-20 gradient-${feature.color} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-${feature.color} group-hover:scale-110 transition-transform pulse-glow`}>
                    <feature.icon className={`h-10 w-10 text-${feature.color}-foreground`} />
                  </div>
                  <h3 className={`font-bold text-2xl mb-4 gradient-text${feature.color === 'success' ? '-success' : feature.color === 'secondary' ? '-secondary' : ''}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section with Conic Gradient */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-conic opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl xl:text-6xl font-bold mb-6">
              <span className="gradient-text-secondary">Shop by Category</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our wide range of premium coconut products
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {categories.map((category, index) => (
              <Link key={index} to="/products">
                <div className="gradient-border hover-tilt">
                  <Card className={`border-none shadow-soft ${category.color} group cursor-pointer spotlight`}>
                    <CardContent className="pt-12 pb-10 text-center">
                      <div className="text-7xl mb-6 group-hover:scale-125 transition-transform float-animation" style={{ animationDelay: `${index * 0.5}s` }}>
                        {category.icon}
                      </div>
                      <h3 className="font-bold text-xl">{category.name}</h3>
                    </CardContent>
                  </Card>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section with Animated Mesh */}
      <section className="py-24 relative overflow-hidden animated-mesh">
        <div className="absolute inset-0 pattern-grid opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl xl:text-6xl font-bold mb-6">
              <span className="gradient-text">Featured Products</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Handpicked selection of our finest organic coconuts and products
            </p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="border-none shadow-soft glass-card">
                  <div className="aspect-square bg-muted shimmer"></div>
                  <CardContent className="p-4 space-y-3">
                    <div className="h-4 bg-muted rounded shimmer"></div>
                    <div className="h-3 bg-muted rounded shimmer w-2/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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

          <div className="text-center mt-16">
            <Button asChild size="lg" className="gradient-primary border-none shadow-lg btn-enhanced btn-glow hover:scale-105">
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section with Radial Gradient */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full filter blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl xl:text-6xl font-bold mb-6">
              <span className="gradient-text-success">What Our Customers Say</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real experiences from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-soft hover-tilt glass-card spotlight">
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full gradient-animated flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg pulse-glow">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-warning text-warning" />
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

      {/* Newsletter Section with Animated Gradient */}
      <section className="py-24 gradient-animated relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8 inline-block">
              <div className="text-6xl mb-4 float-animation">📧</div>
            </div>
            <h2 className="text-4xl xl:text-5xl font-bold mb-6 text-primary-foreground">
              Join Our Community
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10">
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
                className="flex-1 h-14 glass-card border-none text-foreground placeholder:text-muted-foreground shadow-lg"
              />
              <Button 
                type="submit" 
                size="lg" 
                disabled={subscribing}
                className="h-14 px-10 bg-background text-foreground hover:bg-background/90 shadow-lg btn-enhanced btn-shine hover:scale-105"
              >
                {subscribing ? "Subscribing..." : "Subscribe"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
            <p className="text-sm text-primary-foreground/70 mt-8">
              🎉 Join 10,000+ subscribers • Unsubscribe anytime • No spam, ever
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
