import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Award, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { getSiteSettings } from "@/db/api";

export default function About() {
  const [siteName, setSiteName] = useState("Nariyelwala.com");

  useEffect(() => {
    loadSiteName();
  }, []);

  const loadSiteName = async () => {
    try {
      const data = await getSiteSettings();
      const siteNameSetting = data.find((s) => s.key === 'site_name');
      if (siteNameSetting) {
        setSiteName(typeof siteNameSetting.value === 'string' 
          ? siteNameSetting.value 
          : siteNameSetting.value);
      }
    } catch (error) {
      console.error("Error loading site name:", error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="absolute inset-0 gradient-mesh opacity-20 blur-3xl -z-10"></div>
          <h1 className="text-5xl xl:text-6xl font-bold mb-6">
            <span className="gradient-text">About {siteName}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Where tradition meets sustainability in every coconut
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-16 space-y-6">
          <p className="text-muted-foreground leading-relaxed text-lg">
            At {siteName}, we're passionate about bringing you the finest coconut products nature has to offer. 
            Our journey began with a simple mission: to share the incredible health benefits and natural goodness of 
            sustainably grown coconuts with people around the world.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            We work directly with certified organic coconut farms across India, ensuring that every product meets our high standards 
            for quality, purity, and environmental responsibility. From refreshing coconut water to premium virgin coconut oil, 
            each item is carefully selected and processed to preserve its natural goodness and nutritional value.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {siteName} represents the blossoming of nature's perfect fruit. We believe in combining traditional farming wisdom 
            with modern sustainable practices to bring you the best coconut products while caring for our planet and supporting 
            local farming communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="border-none shadow-soft hover-lift glass-primary">
            <CardContent className="pt-8 pb-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 gradient-success rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow-secondary">
                  <Leaf className="h-7 w-7 text-success-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-3 gradient-text-success">Sustainable Sourcing</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We partner with eco-friendly farms that prioritize environmental conservation and sustainable practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-soft hover-lift glass-secondary">
            <CardContent className="pt-8 pb-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 gradient-accent rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow-accent">
                  <Award className="h-7 w-7 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-3 gradient-text">Premium Quality</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Every product undergoes rigorous quality control to ensure you receive only the best coconut products.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-soft hover-lift glass-accent">
            <CardContent className="pt-8 pb-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 gradient-secondary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow-primary">
                  <Heart className="h-7 w-7 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-3 gradient-text-secondary">Health & Wellness</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We're committed to promoting natural health and wellness through the power of coconut nutrition.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-soft hover-lift glass-primary">
            <CardContent className="pt-8 pb-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow-primary">
                  <Users className="h-7 w-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-3 gradient-text">Community Focus</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We support local farming communities and contribute to their economic development and well-being.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="gradient-animated text-primary-foreground border-none shadow-soft relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-20"></div>
          <CardContent className="p-8 xl:p-12 text-center relative z-10">
            <h2 className="text-3xl xl:text-4xl font-bold mb-6">Our Commitment</h2>
            <p className="text-lg opacity-90">
              We believe in transparency, sustainability, and delivering products that make a positive impact 
              on your health and the environment. Every purchase supports sustainable farming practices and 
              helps build stronger communities.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
