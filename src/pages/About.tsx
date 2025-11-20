import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Award, Users } from "lucide-react";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl xl:text-6xl font-bold mb-6">
            <span className="gradient-text">About Krishna's Grove</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Where tradition meets sustainability in every coconut
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-16 space-y-6">
          <p className="text-muted-foreground leading-relaxed text-lg">
            At Krishna's Grove, we're passionate about bringing you the finest coconut products nature has to offer. 
            Our journey began with a simple mission: to share the incredible health benefits and divine taste of 
            naturally grown coconuts with people around the world.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            We work directly with certified organic coconut farms in Kerala, ensuring that every product meets our high standards 
            for quality, purity, and environmental responsibility. From our refreshing tender coconuts to our premium 
            mature coconuts, each item is carefully selected and harvested to preserve its natural goodness.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Named after Lord Krishna, our grove embodies the principles of purity, sustainability, and divine quality. 
            We believe in traditional farming methods combined with modern sustainable practices to bring you the best 
            coconuts while caring for our planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Leaf className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Sustainable Sourcing</h3>
                  <p className="text-sm text-muted-foreground">
                    We partner with eco-friendly farms that prioritize environmental conservation and sustainable practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
                  <p className="text-sm text-muted-foreground">
                    Every product undergoes rigorous quality control to ensure you receive only the best coconut products.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Health & Wellness</h3>
                  <p className="text-sm text-muted-foreground">
                    We're committed to promoting natural health and wellness through the power of coconut nutrition.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Community Focus</h3>
                  <p className="text-sm text-muted-foreground">
                    We support local farming communities and contribute to their economic development and well-being.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Our Commitment</h2>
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
