import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Settings,
  Tractor,
  Tag,
  FileText
} from "lucide-react";
import { AdminProducts } from "@/components/admin/AdminProducts";
import { AdminOrders } from "@/components/admin/AdminOrders";
import { AdminUsers } from "@/components/admin/AdminUsers";
import { AdminHeroSlides } from "@/components/admin/AdminHeroSlides";
import { AdminTestimonials } from "@/components/admin/AdminTestimonials";
import { AdminSettings } from "@/components/admin/AdminSettings";
import { AdminNewsletter } from "@/components/admin/AdminNewsletter";
import { AdminFarms } from "@/components/admin/AdminFarms";
import AdminCategories from "@/components/admin/AdminCategories";
import AdminBlogs from "@/components/admin/AdminBlogs";
import { formatPrice } from "@/lib/currency";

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
  const [activeTab, setActiveTab] = useState("dashboard");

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
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-4 py-8 relative">
        <div className="mb-8 text-center">
          <div className="inline-block mb-4 px-6 py-2 rounded-full glass-card border border-primary/20">
            <span className="text-sm font-medium text-primary">⚡ Admin Control Center</span>
          </div>
          <h1 className="text-5xl font-bold mb-3 tracking-tight">
            <span className="gradient-text animate-gradient">Admin Dashboard</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Manage your e-commerce platform with powerful tools and insights
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="flex justify-center mb-6">
            <TabsList className="glass-card border border-primary/10 p-2 h-auto flex-wrap justify-center gap-2 shadow-glow">
              <TabsTrigger 
                value="dashboard" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary-glow data-[state=active]:text-primary-foreground transition-all duration-300 hover:scale-105"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger 
                value="products" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-secondary data-[state=active]:to-secondary/80 data-[state=active]:text-secondary-foreground transition-all duration-300 hover:scale-105"
              >
                <Package className="h-4 w-4" />
                Products
              </TabsTrigger>
              <TabsTrigger 
                value="categories" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground transition-all duration-300 hover:scale-105"
              >
                <Tag className="h-4 w-4" />
                Categories
              </TabsTrigger>
              <TabsTrigger 
                value="farms" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-success data-[state=active]:to-success/80 data-[state=active]:text-white transition-all duration-300 hover:scale-105"
              >
                <Tractor className="h-4 w-4" />
                Farms
              </TabsTrigger>
              <TabsTrigger 
                value="orders" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-accent data-[state=active]:to-accent/80 data-[state=active]:text-accent-foreground transition-all duration-300 hover:scale-105"
              >
                <ShoppingCart className="h-4 w-4" />
                Orders
              </TabsTrigger>
              <TabsTrigger 
                value="users" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-success data-[state=active]:to-success/80 data-[state=active]:text-white transition-all duration-300 hover:scale-105"
              >
                <Users className="h-4 w-4" />
                Users
              </TabsTrigger>
              <TabsTrigger 
                value="hero-slides" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground transition-all duration-300 hover:scale-105"
              >
                <ImageIcon className="h-4 w-4" />
                Hero Slides
              </TabsTrigger>
              <TabsTrigger 
                value="testimonials" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-accent data-[state=active]:to-primary data-[state=active]:text-accent-foreground transition-all duration-300 hover:scale-105"
              >
                <MessageSquare className="h-4 w-4" />
                Testimonials
              </TabsTrigger>
              <TabsTrigger 
                value="newsletter" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-secondary data-[state=active]:to-accent data-[state=active]:text-secondary-foreground transition-all duration-300 hover:scale-105"
              >
                <Mail className="h-4 w-4" />
                Newsletter
              </TabsTrigger>
              <TabsTrigger 
                value="blogs" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground transition-all duration-300 hover:scale-105"
              >
                <FileText className="h-4 w-4" />
                Blogs
              </TabsTrigger>
              <TabsTrigger 
                value="settings" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-success data-[state=active]:to-primary data-[state=active]:text-white transition-all duration-300 hover:scale-105"
              >
                <Settings className="h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card 
                className="border-none shadow-glow glass-primary hover-lift group relative overflow-hidden cursor-pointer"
                onClick={() => setActiveTab("products")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Products
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Package className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-4xl font-bold gradient-text mb-1">
                    {loading ? "..." : stats.totalProducts}
                  </div>
                  <p className="text-xs text-muted-foreground">Active inventory items</p>
                </CardContent>
              </Card>

              <Card 
                className="border-none shadow-glow glass-secondary hover-lift group relative overflow-hidden cursor-pointer"
                onClick={() => setActiveTab("orders")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Orders
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                    <ShoppingCart className="h-5 w-5 text-secondary group-hover:scale-110 transition-transform" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-4xl font-bold gradient-text-secondary mb-1">
                    {loading ? "..." : stats.totalOrders}
                  </div>
                  <p className="text-xs text-muted-foreground">Completed transactions</p>
                </CardContent>
              </Card>

              <Card 
                className="border-none shadow-glow glass-accent hover-lift group relative overflow-hidden cursor-pointer"
                onClick={() => setActiveTab("users")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Users
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Users className="h-5 w-5 text-accent group-hover:scale-110 transition-transform" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-4xl font-bold gradient-text mb-1">
                    {loading ? "..." : stats.totalUsers}
                  </div>
                  <p className="text-xs text-muted-foreground">Registered members</p>
                </CardContent>
              </Card>

              <Card 
                className="border-none shadow-glow glass-success hover-lift group relative overflow-hidden cursor-pointer"
                onClick={() => setActiveTab("orders")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Revenue (30 days)
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-success/10 group-hover:bg-success/20 transition-colors">
                    <Mail className="h-5 w-5 text-success group-hover:scale-110 transition-transform" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-4xl font-bold gradient-text-success mb-1">
                    {loading ? "..." : formatPrice(stats.totalRevenue)}
                  </div>
                  <p className="text-xs text-muted-foreground">Last month earnings</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-none shadow-glow glass-card relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
              <CardHeader className="relative z-10">
                <CardTitle className="gradient-text text-2xl">Quick Actions</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Frequently used management tools</p>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                <button 
                  onClick={() => setActiveTab("products")}
                  className="group p-6 glass-primary rounded-xl hover-lift cursor-pointer border border-primary/20 hover:border-primary/40 transition-all duration-300 text-left relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-3 group-hover:scale-110 transition-transform">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1 text-lg">Add Product</h3>
                    <p className="text-sm text-muted-foreground">Create a new product listing</p>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab("hero-slides")}
                  className="group p-6 glass-secondary rounded-xl hover-lift cursor-pointer border border-secondary/20 hover:border-secondary/40 transition-all duration-300 text-left relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="p-3 rounded-lg bg-secondary/10 w-fit mb-3 group-hover:scale-110 transition-transform">
                      <ImageIcon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-semibold mb-1 text-lg">Add Hero Slide</h3>
                    <p className="text-sm text-muted-foreground">Create carousel slide</p>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab("testimonials")}
                  className="group p-6 glass-accent rounded-xl hover-lift cursor-pointer border border-accent/20 hover:border-accent/40 transition-all duration-300 text-left relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="p-3 rounded-lg bg-accent/10 w-fit mb-3 group-hover:scale-110 transition-transform">
                      <MessageSquare className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="font-semibold mb-1 text-lg">Add Testimonial</h3>
                    <p className="text-sm text-muted-foreground">Add customer review</p>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab("settings")}
                  className="group p-6 glass-success rounded-xl hover-lift cursor-pointer border border-success/20 hover:border-success/40 transition-all duration-300 text-left relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="p-3 rounded-lg bg-success/10 w-fit mb-3 group-hover:scale-110 transition-transform">
                      <Settings className="h-6 w-6 text-success" />
                    </div>
                    <h3 className="font-semibold mb-1 text-lg">Site Settings</h3>
                    <p className="text-sm text-muted-foreground">Update site configuration</p>
                  </div>
                </button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <AdminProducts />
          </TabsContent>

          <TabsContent value="categories">
            <AdminCategories />
          </TabsContent>

          <TabsContent value="farms">
            <AdminFarms />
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

          <TabsContent value="blogs">
            <AdminBlogs />
          </TabsContent>

          <TabsContent value="settings">
            <AdminSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
