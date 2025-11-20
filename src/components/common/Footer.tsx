import React from "react";
import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="gradient-mesh border-t relative overflow-hidden">
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      <div className="container mx-auto py-16 px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 gradient-animated rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground font-bold text-2xl">🌴</span>
              </div>
              <div>
                <span className="text-lg font-bold gradient-text block leading-tight">Krishna's Grove</span>
                <span className="text-[10px] text-muted-foreground tracking-wide">PREMIUM COCONUTS</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium organic coconuts sourced directly from sustainable farms. Experience nature's finest.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-10 h-10 rounded-lg glass-primary flex items-center justify-center hover:shadow-glow-primary transition-all hover:scale-110">
                <Facebook className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg glass-secondary flex items-center justify-center hover:shadow-glow-secondary transition-all hover:scale-110">
                <Instagram className="w-4 h-4 text-secondary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg glass-accent flex items-center justify-center hover:shadow-glow-accent transition-all hover:scale-110">
                <Twitter className="w-4 h-4 text-accent" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/products" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Shop Products
              </Link>
              <Link to="/farms" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Our Farms
              </Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <div className="space-y-2">
              <Link to="/profile" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                My Account
              </Link>
              <Link to="/cart" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Shopping Cart
              </Link>
              <Link to="/wishlist" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Wishlist
              </Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Help & FAQ
              </Link>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Krishna Farms, Coconut Grove<br />
                  Kerala, India
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <p className="text-sm text-muted-foreground">+91 1234567890</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <p className="text-sm text-muted-foreground">info@krishnacoconut.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            {currentYear} Krishna's Grove
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
