import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { getSiteSettings, subscribeToNewsletter } from "@/db/api";
import { toast } from "sonner";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [settings, setSettings] = useState({
    site_name: "CocoBloom",
    contact_email: "info@cocobloom.com",
    contact_phone: "+91 1234567890",
    contact_address: "123 Coconut Lane, Kerala, India",
    facebook_url: "https://facebook.com",
    instagram_url: "https://instagram.com",
    twitter_url: "https://twitter.com",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await getSiteSettings();
      const newSettings: any = { ...settings };
      
      data.forEach((setting) => {
        if (setting.key === 'contact_info' && typeof setting.value === 'object') {
          // Extract contact info from the JSONB object
          newSettings.contact_email = setting.value.email || settings.contact_email;
          newSettings.contact_phone = setting.value.phone || settings.contact_phone;
          newSettings.contact_address = setting.value.address || settings.contact_address;
        } else if (setting.key === 'social_media' && typeof setting.value === 'object') {
          // Extract social media URLs from the JSONB object
          newSettings.facebook_url = setting.value.facebook || settings.facebook_url;
          newSettings.instagram_url = setting.value.instagram || settings.instagram_url;
          newSettings.twitter_url = setting.value.twitter || settings.twitter_url;
        } else {
          // Handle simple string values
          newSettings[setting.key] = typeof setting.value === 'string' 
            ? setting.value 
            : setting.value;
        }
      });
      
      setSettings(newSettings);
    } catch (error) {
      console.error("Error loading footer settings:", error);
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setSubscribing(true);
    try {
      await subscribeToNewsletter(email);
      toast.success("Successfully subscribed to newsletter!");
      setEmail("");
    } catch (error: any) {
      console.error("Error subscribing to newsletter:", error);
      toast.error(error?.message || "Failed to subscribe. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Farms", path: "/farms" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const categories = [
    { name: "Fresh Coconuts", path: "/products?category=fresh" },
    { name: "Coconut Oil", path: "/products?category=oil" },
    { name: "Coconut Water", path: "/products?category=water" },
    { name: "Dried Coconut", path: "/products?category=dried" },
  ];

  const support = [
    { name: "FAQ", path: "/faq" },
    { name: "Shipping Info", path: "/shipping" },
    { name: "Returns", path: "/returns" },
    { name: "Privacy Policy", path: "/privacy" },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-mesh opacity-50"></div>
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      
      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
              <div className="glass-card p-8 rounded-2xl shadow-soft">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 gradient-text">Stay Connected</h3>
                    <p className="text-muted-foreground">
                      Subscribe to our newsletter for exclusive offers, health tips, and coconut recipes!
                    </p>
                  </div>
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <Input 
                      type="email" 
                      placeholder="Enter your email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={subscribing}
                      className="flex-1 glass-primary border-none"
                    />
                    <Button 
                      type="submit"
                      disabled={subscribing}
                      className="gradient-secondary border-none shadow-lg hover:shadow-glow-secondary"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {subscribing ? "Subscribing..." : "Subscribe"}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 gradient-animated rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-primary-foreground font-bold text-3xl">🥥</span>
                </div>
                <div>
                  <span className="text-2xl font-bold gradient-text block leading-tight">{settings.site_name}</span>
                  <span className="text-[10px] text-muted-foreground tracking-widest">PREMIUM COCONUT PRODUCTS</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                Your trusted source for premium coconut products. We bring nature's finest directly from sustainable farms to your doorstep, ensuring quality, freshness, and environmental responsibility.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group">
                  <div className="w-10 h-10 rounded-lg glass-primary flex items-center justify-center group-hover:shadow-glow-primary transition-all">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <span>{settings.contact_phone}</span>
                </a>
                <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-secondary transition-colors group">
                  <div className="w-10 h-10 rounded-lg glass-secondary flex items-center justify-center group-hover:shadow-glow-secondary transition-all">
                    <Mail className="h-4 w-4 text-secondary" />
                  </div>
                  <span>{settings.contact_email}</span>
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground group">
                  <div className="w-10 h-10 rounded-lg glass-accent flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-accent" />
                  </div>
                  <span>{settings.contact_address}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 pt-2">
                {settings.facebook_url && settings.facebook_url !== "#" && (
                  <a 
                    href={settings.facebook_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl glass-primary flex items-center justify-center hover:shadow-glow-primary transition-all hover:scale-110 group"
                  >
                    <Facebook className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  </a>
                )}
                {settings.instagram_url && settings.instagram_url !== "#" && (
                  <a 
                    href={settings.instagram_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl glass-secondary flex items-center justify-center hover:shadow-glow-secondary transition-all hover:scale-110 group"
                  >
                    <Instagram className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
                  </a>
                )}
                {settings.twitter_url && settings.twitter_url !== "#" && (
                  <a 
                    href={settings.twitter_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl glass-accent flex items-center justify-center hover:shadow-glow-accent transition-all hover:scale-110 group"
                  >
                    <Twitter className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                  </a>
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 gradient-text">Quick Links</h3>
              <div className="space-y-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 transform duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-lg font-bold mb-6 gradient-text-secondary">Categories</h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <Link
                    key={category.path}
                    to={category.path}
                    className="block text-sm text-muted-foreground hover:text-secondary transition-colors hover:translate-x-1 transform duration-200"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-6 gradient-text-success">Support</h3>
              <div className="space-y-3">
                {support.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block text-sm text-muted-foreground hover:text-success transition-colors hover:translate-x-1 transform duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                {currentYear} {settings.site_name}
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
                <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
                <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                <Link to="/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
                <span>Certified Organic</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
