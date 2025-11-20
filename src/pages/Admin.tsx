import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getDashboardStats } from "@/db/api";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Mail, 
  Image as ImageIcon,
  MessageSquare,
  Settings 
} from "lucide-react";
import { AdminProducts } from "@/components/admin/AdminProducts";
import { AdminOrders } from "@/components/admin/AdminOrders";
import { AdminUsers } from "@/components/admin/AdminUsers";
import { AdminHeroSlides } from "@/components/admin/AdminHeroSlides";
import { AdminTestimonials } from "@/components/admin/AdminTestimonials";
import { AdminSettings } from "@/components/admin/AdminSettings";
import { AdminNewsletter } from "@/components/admin/AdminNewsletter";

export default function Admin() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalSubscribers: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (profile && profile.role !== "admin") {
      navigate("/");
      return;
    }

    loadStats();
  }, [user, profile, navigate]);

  const loadStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || !profile || profile.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">Admin Dashboard</span>
          </h1>
          <p className="text-muted-foreground">
            Manage your e-commerce platform
          </p>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="glass-card border-none p-1 h-auto flex-wrap justify-start gap-2">
            <TabsTrigger value="dashboard" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="hero-slides" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              Hero Slides
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Testimonials
            </TabsTrigger>
            <TabsTrigger value="newsletter" className="gap-2">
              <Mail className="h-4 w-4" />
              Newsletter
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-none shadow-soft glass-primary hover-tilt">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Products
                  </CardTitle>
                  <Package className="h-5 w-5 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold gradient-text">
                    {loading ? "..." : stats.totalProducts}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-soft glass-secondary hover-tilt">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Orders
                  </CardTitle>
                  <ShoppingCart className="h-5 w-5 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold gradient-text-secondary">
                    {loading ? "..." : stats.totalOrders}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-soft glass-accent hover-tilt">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Users
                  </CardTitle>
                  <Users className="h-5 w-5 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold gradient-text">
                    {loading ? "..." : stats.totalUsers}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-soft glass-success hover-tilt">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Revenue (30 days)
                  </CardTitle>
                  <Mail className="h-5 w-5 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold gradient-text-success">
                    {loading ? "..." : `$${stats.totalRevenue.toFixed(2)}`}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-none shadow-soft glass-card">
              <CardHeader>
                <CardTitle className="gradient-text">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 glass-primary rounded-lg hover-lift cursor-pointer">
                  <Package className="h-8 w-8 text-primary mb-2" />
                  <h3 className="font-semibold mb-1">Add Product</h3>
                  <p className="text-sm text-muted-foreground">Create a new product</p>
                </div>
                <div className="p-4 glass-secondary rounded-lg hover-lift cursor-pointer">
                  <ImageIcon className="h-8 w-8 text-secondary mb-2" />
                  <h3 className="font-semibold mb-1">Add Hero Slide</h3>
                  <p className="text-sm text-muted-foreground">Create carousel slide</p>
                </div>
                <div className="p-4 glass-accent rounded-lg hover-lift cursor-pointer">
                  <MessageSquare className="h-8 w-8 text-accent mb-2" />
                  <h3 className="font-semibold mb-1">Add Testimonial</h3>
                  <p className="text-sm text-muted-foreground">Add customer review</p>
                </div>
                <div className="p-4 glass-success rounded-lg hover-lift cursor-pointer">
                  <Settings className="h-8 w-8 text-success mb-2" />
                  <h3 className="font-semibold mb-1">Site Settings</h3>
                  <p className="text-sm text-muted-foreground">Update site config</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <AdminProducts />
          </TabsContent>

          <TabsContent value="orders">
            <AdminOrders />
          </TabsContent>

          <TabsContent value="users">
            <AdminUsers />
          </TabsContent>

          <TabsContent value="hero-slides">
            <AdminHeroSlides />
          </TabsContent>

          <TabsContent value="testimonials">
            <AdminTestimonials />
          </TabsContent>

          <TabsContent value="newsletter">
            <AdminNewsletter />
          </TabsContent>

          <TabsContent value="settings">
            <AdminSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
