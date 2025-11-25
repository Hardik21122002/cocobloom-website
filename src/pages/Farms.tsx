import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFarms } from "@/db/api";
import type { Farm } from "@/types/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Leaf, Award, TrendingUp, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/currency";

export default function Farms() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFarms();
  }, []);

  const loadFarms = async () => {
    try {
      setLoading(true);
      const data = await getFarms();
      const activeFarms = data.filter(farm => farm.is_active);
      setFarms(activeFarms);
    } catch (error) {
      console.error("Error loading farms:", error);
      toast.error("Failed to load farms");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 xl:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full mb-6">
              <Leaf className="w-4 h-4" />
              <span className="text-sm font-medium">Farm Direct Program</span>
            </div>
            <h1 className="text-4xl xl:text-6xl font-bold mb-6">
              Fresh Coconuts Directly from Farms
            </h1>
            <p className="text-lg xl:text-xl text-primary-foreground/90">
              Connect with certified coconut farms and order fresh coconuts in bulk. 
              Support sustainable farming while enjoying premium quality at wholesale prices.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-6 bg-background rounded-xl shadow-sm">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Certified Farms</h3>
                <p className="text-sm text-muted-foreground">
                  All farms are certified organic and follow sustainable practices
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-background rounded-xl shadow-sm">
              <div className="p-3 bg-primary/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Wholesale Prices</h3>
                <p className="text-sm text-muted-foreground">
                  Get the best prices by ordering directly from the source
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-background rounded-xl shadow-sm">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fresh & Natural</h3>
                <p className="text-sm text-muted-foreground">
                  Coconuts harvested fresh and delivered directly to you
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Farms Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full bg-muted" />
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 bg-muted" />
                    <Skeleton className="h-4 w-1/2 bg-muted" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full bg-muted" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : farms.length === 0 ? (
            <div className="text-center py-16">
              <Leaf className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Farms Found</h3>
              <p className="text-muted-foreground">
                No farms available at the moment. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {farms.map((farm) => (
                <Card key={farm.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group border-none shadow-soft">
                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                    {farm.cover_image_url || farm.image_url ? (
                      <img
                        src={farm.cover_image_url || farm.image_url || ""}
                        alt={farm.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Leaf className="w-20 h-20 text-primary/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {farm.featured && (
                      <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground shadow-lg">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                    {farm.certifications && farm.certifications.length > 0 && (
                      <Badge className="absolute top-4 left-4 bg-green-600 text-white shadow-lg">
                        <Award className="w-3 h-3 mr-1" />
                        Certified
                      </Badge>
                    )}
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {farm.name}
                    </CardTitle>
                    {farm.location && (
                      <CardDescription className="flex items-center gap-1 text-sm">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="line-clamp-1">
                          {farm.location}{farm.country ? `, ${farm.country}` : ""}
                        </span>
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {farm.description || "Fresh coconuts directly from the farm"}
                    </p>

                    <div className="pt-3 border-t space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Min. Order</span>
                        <span className="font-semibold text-primary">{farm.minimum_order_kg} kg</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Price per kg</span>
                        <span className="font-bold text-lg">{formatPrice(farm.price_per_kg)}</span>
                      </div>
                      {farm.certifications && farm.certifications.length > 0 && (
                        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 px-3 py-2 rounded-lg">
                          <CheckCircle className="w-4 h-4 flex-shrink-0" />
                          <span className="font-medium">{farm.certifications[0]}</span>
                        </div>
                      )}
                    </div>

                    <Link to={`/farms/${farm.slug}`} className="block">
                      <Button className="w-full group/btn shadow-md hover:shadow-lg transition-all" size="lg">
                        <span>View Farm Details</span>
                        <Leaf className="w-4 h-4 ml-2 group-hover/btn:rotate-12 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
