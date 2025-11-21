import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, Phone, MapPin } from "lucide-react";
import { getSiteSetting } from "@/db/api";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    phone: "+91 98765 43210",
    email: "info@cocobloom.com",
    address: "Coconut Grove Estate, Kochi, Kerala 682001, India"
  });

  useEffect(() => {
    loadContactInfo();
  }, []);

  const loadContactInfo = async () => {
    try {
      const settings = await getSiteSetting("contact_info");
      if (settings?.value) {
        setContactInfo({
          phone: settings.value.phone || contactInfo.phone,
          email: settings.value.email || contactInfo.email,
          address: settings.value.address || contactInfo.address
        });
      }
    } catch (error) {
      console.error("Error loading contact info:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-30"></div>
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl xl:text-6xl font-bold mb-6">
              <span className="gradient-text">Get in Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have questions about our products? We're here to help and would love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="border-none shadow-soft hover-lift glass-primary text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-primary">
                  <Phone className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2 gradient-text">Call Us</h3>
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="text-muted-foreground hover:text-primary transition-colors">
                  {contactInfo.phone}
                </a>
                <p className="text-xs text-muted-foreground mt-2">Mon-Fri 9am-6pm IST</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-secondary text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-secondary">
                  <Mail className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2 gradient-text-secondary">Email Us</h3>
                <a href={`mailto:${contactInfo.email}`} className="text-muted-foreground hover:text-secondary transition-colors">
                  {contactInfo.email}
                </a>
                <p className="text-xs text-muted-foreground mt-2">24/7 Support</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft hover-lift glass-accent text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-accent">
                  <MapPin className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2 gradient-text">Visit Us</h3>
                <p className="text-muted-foreground text-sm whitespace-pre-line">
                  {contactInfo.address}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <Card className="lg:col-span-3 border-none shadow-soft glass-card">
              <CardHeader>
                <CardTitle className="text-2xl gradient-text">Send us a Message</CardTitle>
                <p className="text-sm text-muted-foreground">Fill out the form below and we'll get back to you within 24 hours.</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={loading}
                        className="glass-primary border-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                        className="glass-primary border-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-semibold">Your Message *</Label>
                    <Textarea
                      id="message"
                      rows={6}
                      placeholder="Tell us how we can help you..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      disabled={loading}
                      className="glass-primary border-none resize-none"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full gradient-primary border-none shadow-lg hover:shadow-glow-primary transition-all" 
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                    <span className="ml-2">→</span>
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-none shadow-soft glass-card">
              <CardHeader>
                <CardTitle className="text-2xl gradient-text-secondary">Why Choose Us?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg glass-success flex items-center justify-center flex-shrink-0">
                    <span className="text-success text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">100% Organic</h4>
                    <p className="text-sm text-muted-foreground">All our coconuts are certified organic and naturally grown.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg glass-secondary flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Farm Fresh</h4>
                    <p className="text-sm text-muted-foreground">Delivered fresh from our partner farms to your door.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg glass-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-accent text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Fast Shipping</h4>
                    <p className="text-sm text-muted-foreground">Quick and reliable delivery across the country.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg glass-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-primary text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">24/7 Support</h4>
                    <p className="text-sm text-muted-foreground">Our team is always here to help you.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
