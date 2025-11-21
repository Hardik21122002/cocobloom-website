import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { getFarmBySlug, getFarmReviews, createFarmReview } from "@/db/api";
import { useAuth } from "@/contexts/AuthContext";
import type { Farm, FarmReviewWithProfile } from "@/types/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { MapPin, Star, Award, Calendar, TrendingUp, Leaf, ShoppingCart, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import { supabase } from "@/db/supabase";
import { formatPrice } from "@/lib/currency";

interface FarmOrderForm {
  quantity_kg: number;
  customer_name: string;
  customer_email: string;
  shipping_address: string;
  shipping_city: string;
  shipping_country: string;
  shipping_postal_code: string;
}

interface ReviewForm {
  rating: number;
  comment: string;
}

export default function FarmDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [farm, setFarm] = useState<Farm | null>(null);
  const [reviews, setReviews] = useState<FarmReviewWithProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const orderForm = useForm<FarmOrderForm>({
    defaultValues: {
      quantity_kg: 10,
      customer_name: "",
      customer_email: "",
      shipping_address: "",
      shipping_city: "",
      shipping_country: "",
      shipping_postal_code: "",
    },
  });

  const reviewForm = useForm<ReviewForm>({
    defaultValues: {
      rating: 5,
      comment: "",
    },
  });

  useEffect(() => {
    if (slug) {
      loadFarmData();
    }
  }, [slug]);

  const loadFarmData = async () => {
    try {
      setLoading(true);
      const [farmData, reviewsData] = await Promise.all([
        getFarmBySlug(slug!),
        getFarmReviews(slug!).catch(() => []),
      ]);
      
      if (!farmData) {
        toast.error("Farm not found");
        navigate("/farms");
        return;
      }
      
      setFarm(farmData);
      setReviews(reviewsData);
    } catch (error) {
      console.error("Error loading farm:", error);
      toast.error("Failed to load farm details");
    } finally {
      setLoading(false);
    }
  };

  const handleOrderSubmit = async (data: FarmOrderForm) => {
    if (!farm) return;
    
    if (data.quantity_kg < farm.minimum_order_kg) {
      toast.error(`Minimum order is ${farm.minimum_order_kg} kg`);
      return;
    }

    if (data.quantity_kg > farm.available_stock_kg) {
      toast.error(`Only ${farm.available_stock_kg} kg available`);
      return;
    }

    try {
      setSubmitting(true);
      
      const totalAmount = data.quantity_kg * farm.price_per_kg;
      const shippingAddress = {
        address: data.shipping_address,
        city: data.shipping_city,
        country: data.shipping_country,
        postal_code: data.shipping_postal_code,
      };

      // Create checkout session via Edge Function
      const { data: sessionData, error } = await supabase.functions.invoke("create_stripe_checkout", {
        body: {
          type: "farm_order",
          farm_id: farm.id,
          farm_name: farm.name,
          quantity_kg: data.quantity_kg,
          price_per_kg: farm.price_per_kg,
          total_amount: totalAmount,
          customer_email: data.customer_email,
          customer_name: data.customer_name,
          shipping_address: shippingAddress,
          user_id: user?.id || null,
        },
      });

      if (error) {
        const errorMsg = await error?.context?.text();
        throw new Error(errorMsg || "Failed to create checkout session");
      }

      if (sessionData?.url) {
        window.location.href = sessionData.url;
      } else {
        throw new Error("No checkout URL received");
      }
    } catch (error: any) {
      console.error("Order error:", error);
      toast.error(error.message || "Failed to process order");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReviewSubmit = async (data: ReviewForm) => {
    if (!user) {
      toast.error("Please login to submit a review");
      return;
    }

    if (!farm) return;

    try {
      setSubmitting(true);
      await createFarmReview({
        farm_id: farm.id,
        user_id: user.id,
        rating: data.rating,
        comment: data.comment,
      });
      
      toast.success("Review submitted successfully");
      setReviewDialogOpen(false);
      reviewForm.reset();
      loadFarmData();
    } catch (error: any) {
      console.error("Review error:", error);
      if (error.message?.includes("duplicate")) {
        toast.error("You have already reviewed this farm");
      } else {
        toast.error("Failed to submit review");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Skeleton className="h-96 w-full bg-muted" />
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-6">
              <Skeleton className="h-64 w-full bg-muted" />
              <Skeleton className="h-48 w-full bg-muted" />
            </div>
            <div>
              <Skeleton className="h-96 w-full bg-muted" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!farm) {
    return null;
  }

  const totalAmount = orderForm.watch("quantity_kg") * farm.price_per_kg;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-96 bg-muted overflow-hidden">
        {farm.cover_image_url ? (
          <img
            src={farm.cover_image_url}
            alt={farm.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
            <Leaf className="w-32 h-32 text-primary/40" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-4">
              {farm.featured && (
                <Badge className="bg-secondary text-secondary-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  Featured Farm
                </Badge>
              )}
              <div className="flex items-center gap-1 bg-background/90 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-semibold">{farm.rating.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground">({farm.total_reviews})</span>
              </div>
            </div>
            <h1 className="text-4xl xl:text-5xl font-bold mb-2">{farm.name}</h1>
            <p className="text-lg text-muted-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {farm.location}, {farm.country}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="xl:col-span-2 space-y-8">
              {/* About */}
              <Card>
                <CardHeader>
                  <CardTitle>About This Farm</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {farm.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {farm.established_year && (
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Established</p>
                          <p className="font-semibold">{farm.established_year}</p>
                        </div>
                      </div>
                    )}
                    {farm.farm_size_hectares && (
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Farm Size</p>
                          <p className="font-semibold">{farm.farm_size_hectares} hectares</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Certifications */}
              {farm.certifications && farm.certifications.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Certifications & Standards
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-3">
                      {farm.certifications.map((cert, idx) => (
                        <Badge key={idx} variant="secondary" className="text-sm px-4 py-2">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Reviews */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Customer Reviews ({reviews.length})
                    </CardTitle>
                    {farm && (
                      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            Write Review
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Write a Review</DialogTitle>
                          <DialogDescription>
                            Share your experience with {farm.name}
                          </DialogDescription>
                        </DialogHeader>
                        <Form {...reviewForm}>
                          <form onSubmit={reviewForm.handleSubmit(handleReviewSubmit)} className="space-y-4">
                            <FormField
                              control={reviewForm.control}
                              name="rating"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Rating</FormLabel>
                                  <FormControl>
                                    <div className="flex gap-2">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                          key={star}
                                          type="button"
                                          onClick={() => field.onChange(star)}
                                          className="focus:outline-none"
                                        >
                                          <Star
                                            className={`w-8 h-8 ${
                                              star <= field.value
                                                ? "fill-primary text-primary"
                                                : "text-muted-foreground"
                                            }`}
                                          />
                                        </button>
                                      ))}
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={reviewForm.control}
                              name="comment"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Comment</FormLabel>
                                  <FormControl>
                                    <Textarea
                                      {...field}
                                      placeholder="Share your thoughts about this farm..."
                                      rows={4}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <Button type="submit" className="w-full" disabled={submitting}>
                              {submitting ? "Submitting..." : "Submit Review"}
                            </Button>
                          </form>
                        </Form>
                      </DialogContent>
                    </Dialog>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {reviews.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      No reviews yet. Be the first to review this farm!
                    </p>
                  ) : (
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">
                                {review.profile?.full_name || "Anonymous"}
                              </p>
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating
                                          ? "fill-primary text-primary"
                                          : "text-muted-foreground"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  {format(new Date(review.created_at), "MMM d, yyyy")}
                                </span>
                              </div>
                            </div>
                          </div>
                          {review.comment && (
                            <p className="text-muted-foreground">{review.comment}</p>
                          )}
                          <Separator />
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Card */}
            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Fresh Coconuts</CardTitle>
                  <CardDescription>
                    Direct from {farm.name}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-4 bg-primary/5 rounded-lg">
                      <span className="text-sm font-medium">Price per kg</span>
                      <span className="text-2xl font-bold text-primary">
                        {formatPrice(farm.price_per_kg)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Minimum order:</span>
                      <span className="font-semibold">{farm.minimum_order_kg} kg</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Available stock:</span>
                      <span className="font-semibold text-secondary">
                        {farm.available_stock_kg} kg
                      </span>
                    </div>
                  </div>

                  <Separator />

                  {farm && (
                    <Dialog open={orderDialogOpen} onOpenChange={setOrderDialogOpen}>
                      <DialogTrigger asChild>
                        <Button size="lg" className="w-full">
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          Place Order
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Place Farm Order</DialogTitle>
                        <DialogDescription>
                          Order fresh coconuts from {farm.name}
                        </DialogDescription>
                      </DialogHeader>
                      <Form {...orderForm}>
                        <form onSubmit={orderForm.handleSubmit(handleOrderSubmit)} className="space-y-4">
                          <FormField
                            control={orderForm.control}
                            name="quantity_kg"
                            rules={{
                              required: "Quantity is required",
                              min: { value: farm.minimum_order_kg, message: `Minimum ${farm.minimum_order_kg} kg` },
                              max: { value: farm.available_stock_kg, message: `Maximum ${farm.available_stock_kg} kg` },
                            }}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Quantity (kg)</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    {...field}
                                    onChange={(e) => field.onChange(parseFloat(e.target.value))}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="grid grid-cols-2 gap-4">
                            <FormField
                              control={orderForm.control}
                              name="customer_name"
                              rules={{ required: "Name is required" }}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Full Name</FormLabel>
                                  <FormControl>
                                    <Input {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={orderForm.control}
                              name="customer_email"
                              rules={{
                                required: "Email is required",
                                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                              }}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                    <Input type="email" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={orderForm.control}
                            name="shipping_address"
                            rules={{ required: "Address is required" }}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Shipping Address</FormLabel>
                                <FormControl>
                                  <Input {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="grid grid-cols-3 gap-4">
                            <FormField
                              control={orderForm.control}
                              name="shipping_city"
                              rules={{ required: "City is required" }}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>City</FormLabel>
                                  <FormControl>
                                    <Input {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={orderForm.control}
                              name="shipping_country"
                              rules={{ required: "Country is required" }}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Country</FormLabel>
                                  <FormControl>
                                    <Input {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={orderForm.control}
                              name="shipping_postal_code"
                              rules={{ required: "Postal code is required" }}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Postal Code</FormLabel>
                                  <FormControl>
                                    <Input {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div className="p-4 bg-muted rounded-lg space-y-2">
                            <div className="flex justify-between">
                              <span>Quantity:</span>
                              <span className="font-semibold">{orderForm.watch("quantity_kg")} kg</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Price per kg:</span>
                              <span className="font-semibold">{formatPrice(farm.price_per_kg)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-lg font-bold">
                              <span>Total:</span>
                              <span className="text-primary">{formatPrice(totalAmount)}</span>
                            </div>
                          </div>

                          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                            {submitting ? "Processing..." : "Proceed to Payment"}
                          </Button>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                  )}

                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>✓ Secure payment via Stripe</p>
                    <p>✓ Fresh coconuts harvested on order</p>
                    <p>✓ Direct delivery from farm</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
