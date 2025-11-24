import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";
import { ShoppingCart, User, Menu, Heart, LogOut, Phone, Mail } from "lucide-react";
import routes from "../../routes";
import { getSiteSettings } from "@/db/api";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [settings, setSettings] = useState({
    site_name: "CocoBloom",
    contact_email: "info@cocobloom.com",
    contact_phone: "+91 1234567890",
  });
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const { getItemCount } = useCart();
  const navigation = routes.filter((route) => route.visible !== false);
  const cartItemCount = getItemCount();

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
        } else {
          // Handle simple string values
          newSettings[setting.key] = typeof setting.value === 'string' 
            ? setting.value 
            : setting.value;
        }
      });
      
      setSettings(newSettings);
    } catch (error) {
      console.error("Error loading header settings:", error);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground py-2 hidden lg:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Phone className="h-3.5 w-3.5" />
                <span>{settings.contact_phone}</span>
              </a>
              <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Mail className="h-3.5 w-3.5" />
                <span>{settings.contact_email}</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs opacity-90">🌿 100% Organic & Sustainable</span>
              <span className="text-xs opacity-90">🚚 Free Shipping on Orders ₹500+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="glass-card sticky top-0 z-50 border-b shadow-soft">
        <nav className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-14 h-14 gradient-animated rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-glow-primary transition-all duration-300 group-hover:scale-105">
                  <span className="text-primary-foreground font-bold text-3xl">🥥</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-background flex items-center justify-center">
                  <span className="text-[10px]">✓</span>
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold gradient-text block leading-tight">
                  {settings.site_name}
                </span>
                <span className="text-[10px] text-muted-foreground tracking-widest uppercase">Premium Coconut Products</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative text-sm font-semibold transition-all duration-300 group ${
                    location.pathname === item.path
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 ${
                    location.pathname === item.path ? "w-full" : "w-0 group-hover:w-full"
                  }`}></span>
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {user ? (
                <>
                  <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10 hover:text-primary relative group">
                    <Link to="/wishlist">
                      <Heart className="h-5 w-5 transition-transform group-hover:scale-110" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="hover:bg-secondary/10 hover:text-secondary relative group">
                    <Link to="/cart">
                      <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
                      {cartItemCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs gradient-primary border-none shadow-glow-primary">
                          {cartItemCount}
                        </Badge>
                      )}
                    </Link>
                  </Button>
                  <Button variant="ghost" asChild className="hover:bg-accent/10 hover:text-accent group">
                    <Link to="/profile" className="flex items-center gap-2">
                      <User className="h-5 w-5 transition-transform group-hover:scale-110" />
                      <span className="hidden xl:inline-block font-medium">
                        {profile?.full_name || "My Account"}
                      </span>
                    </Link>
                  </Button>
                  {profile?.role === "admin" && (
                    <Button variant="outline" size="sm" asChild className="glass-accent border-none hover:shadow-glow-accent">
                      <Link to="/admin">Admin Panel</Link>
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={handleSignOut} className="hover:bg-destructive/10 hover:text-destructive">
                    <LogOut className="h-5 w-5" />
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="icon" asChild className="hover:bg-secondary/10 hover:text-secondary relative group">
                    <Link to="/cart">
                      <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
                      {cartItemCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs gradient-primary border-none shadow-glow-primary">
                          {cartItemCount}
                        </Badge>
                      )}
                    </Link>
                  </Button>
                  <Button size="sm" asChild className="shadow-lg hover:shadow-glow-primary gradient-primary border-none">
                    <Link to="/login">Sign In</Link>
                  </Button>
                </>
              )}

              {/* Mobile Menu */}
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 glass-card">
                  <div className="flex flex-col gap-6 mt-8">
                    <div className="flex items-center gap-3 pb-4 border-b">
                      <div className="w-12 h-12 gradient-animated rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-primary-foreground font-bold text-2xl">🌴</span>
                      </div>
                      <div>
                        <span className="text-lg font-bold gradient-text block">CocoFarms</span>
                        <span className="text-[9px] text-muted-foreground">PREMIUM COCONUT PRODUCTS</span>
                      </div>
                    </div>
                    {navigation.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`text-base font-semibold transition-colors py-2 px-4 rounded-lg ${
                          location.pathname === item.path
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <div className="pt-4 border-t space-y-3">
                      <a href="tel:+1234567890" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                        <Phone className="h-4 w-4" />
                        <span>+1 (234) 567-890</span>
                      </a>
                      <a href="mailto:info@krishnasgrove.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                        <Mail className="h-4 w-4" />
                        <span>info@krishnasgrove.com</span>
                      </a>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
