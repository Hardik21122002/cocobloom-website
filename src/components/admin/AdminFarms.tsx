import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getFarms, createFarm, updateFarm, deleteFarm } from "@/db/api";
import { toast } from "sonner";
import { Plus, Edit, MapPin, Star, Trash2 } from "lucide-react";
import type { Farm } from "@/types/types";
import { Switch } from "@/components/ui/switch";
import { formatPrice } from "@/lib/currency";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function AdminFarms() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingFarm, setDeletingFarm] = useState<Farm | null>(null);
  const [editingFarm, setEditingFarm] = useState<Farm | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    location: "",
    country: "",
    image_url: "",
    cover_image_url: "",
    minimum_order_kg: 10,
    price_per_kg: 50,
    available_stock_kg: 1000,
    is_active: true,
    featured: false,
    established_year: new Date().getFullYear(),
    farm_size_hectares: 10,
  });

  useEffect(() => {
    loadFarms();
  }, []);

  const loadFarms = async () => {
    try {
      const data = await getFarms();
      setFarms(data);
    } catch (error) {
      console.error("Error loading farms:", error);
      toast.error("Failed to load farms");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingFarm) {
        await updateFarm(editingFarm.id, formData);
        toast.success("Farm updated successfully!");
      } else {
        await createFarm(formData);
        toast.success("Farm created successfully!");
      }
      
      setDialogOpen(false);
      resetForm();
      loadFarms();
    } catch (error) {
      console.error("Error saving farm:", error);
      toast.error("Failed to save farm");
    }
  };

  const handleEdit = (farm: Farm) => {
    setEditingFarm(farm);
    setFormData({
      name: farm.name,
      slug: farm.slug,
      description: farm.description || "",
      location: farm.location || "",
      country: farm.country || "",
      image_url: farm.image_url || "",
      cover_image_url: farm.cover_image_url || "",
      minimum_order_kg: farm.minimum_order_kg,
      price_per_kg: farm.price_per_kg,
      available_stock_kg: farm.available_stock_kg,
      is_active: farm.is_active,
      featured: farm.featured,
      established_year: farm.established_year || new Date().getFullYear(),
      farm_size_hectares: farm.farm_size_hectares || 10,
    });
    setDialogOpen(true);
  };

  const handleDeleteClick = (farm: Farm) => {
    setDeletingFarm(farm);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingFarm) return;

    try {
      await deleteFarm(deletingFarm.id);
      toast.success("Farm deleted successfully!");
      setDeleteDialogOpen(false);
      setDeletingFarm(null);
      loadFarms();
    } catch (error) {
      console.error("Error deleting farm:", error);
      toast.error("Failed to delete farm");
    }
  };

  const resetForm = () => {
    setEditingFarm(null);
    setFormData({
      name: "",
      slug: "",
      description: "",
      location: "",
      country: "",
      image_url: "",
      cover_image_url: "",
      minimum_order_kg: 10,
      price_per_kg: 50,
      available_stock_kg: 1000,
      is_active: true,
      featured: false,
      established_year: new Date().getFullYear(),
      farm_size_hectares: 10,
    });
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      resetForm();
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: editingFarm ? formData.slug : generateSlug(name),
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading farms...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-glow glass-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="gradient-text text-2xl mb-1">🌴 Farm Management</CardTitle>
              <p className="text-sm text-muted-foreground">Manage farm listings and information</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground border-none shadow-glow hover:shadow-primary/50 hover:scale-105 transition-all duration-300">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Farm
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="gradient-text text-2xl">
                    {editingFarm ? "Edit Farm" : "Add New Farm"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Farm Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        required
                        placeholder="Green Valley Farm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="slug">URL Slug *</Label>
                      <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        required
                        placeholder="green-valley-farm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      placeholder="Tell customers about this farm..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Kerala"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        placeholder="India"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image_url">Farm Image URL</Label>
                    <Input
                      id="image_url"
                      value={formData.image_url}
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      placeholder="https://example.com/farm-image.jpg"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cover_image_url">Cover Image URL</Label>
                    <Input
                      id="cover_image_url"
                      value={formData.cover_image_url}
                      onChange={(e) => setFormData({ ...formData, cover_image_url: e.target.value })}
                      placeholder="https://example.com/cover-image.jpg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="minimum_order_kg">Min Order (kg)</Label>
                      <Input
                        id="minimum_order_kg"
                        type="number"
                        value={formData.minimum_order_kg}
                        onChange={(e) => setFormData({ ...formData, minimum_order_kg: parseInt(e.target.value) || 0 })}
                        min="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price_per_kg">Price per kg</Label>
                      <Input
                        id="price_per_kg"
                        type="number"
                        value={formData.price_per_kg}
                        onChange={(e) => setFormData({ ...formData, price_per_kg: parseFloat(e.target.value) || 0 })}
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="available_stock_kg">Stock (kg)</Label>
                      <Input
                        id="available_stock_kg"
                        type="number"
                        value={formData.available_stock_kg}
                        onChange={(e) => setFormData({ ...formData, available_stock_kg: parseFloat(e.target.value) || 0 })}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="established_year">Established Year</Label>
                      <Input
                        id="established_year"
                        type="number"
                        value={formData.established_year}
                        onChange={(e) => setFormData({ ...formData, established_year: parseInt(e.target.value) || new Date().getFullYear() })}
                        min="1900"
                        max={new Date().getFullYear()}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farm_size_hectares">Farm Size (hectares)</Label>
                      <Input
                        id="farm_size_hectares"
                        type="number"
                        value={formData.farm_size_hectares}
                        onChange={(e) => setFormData({ ...formData, farm_size_hectares: parseFloat(e.target.value) || 0 })}
                        min="0"
                        step="0.1"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Label htmlFor="is_active" className="cursor-pointer">Active</Label>
                        <Switch
                          id="is_active"
                          checked={formData.is_active}
                          onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Label htmlFor="featured" className="cursor-pointer">Featured</Label>
                        <Switch
                          id="featured"
                          checked={formData.featured}
                          onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1 bg-gradient-to-r from-primary to-primary-glow">
                      {editingFarm ? "Update Farm" : "Create Farm"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleDialogClose(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Farm</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-center">Price/kg</TableHead>
                  <TableHead className="text-center">Min Order</TableHead>
                  <TableHead className="text-center">Stock</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {farms.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No farms found. Add your first farm to get started!
                    </TableCell>
                  </TableRow>
                ) : (
                  farms.map((farm) => (
                    <TableRow key={farm.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {farm.image_url && (
                            <img
                              src={farm.image_url}
                              alt={farm.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          )}
                          <div>
                            <div className="font-medium flex items-center gap-2">
                              {farm.name}
                              {farm.featured && <Star className="h-4 w-4 fill-primary text-primary" />}
                            </div>
                            <div className="text-xs text-muted-foreground">/{farm.slug}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{farm.location || "—"}{farm.country ? `, ${farm.country}` : ""}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold">{formatPrice(farm.price_per_kg)}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm">{farm.minimum_order_kg} kg</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm">{farm.available_stock_kg} kg</span>
                      </TableCell>
                      <TableCell className="text-center">
                        {farm.is_active ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
                            Inactive
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(farm)}
                            className="hover:bg-primary/10 hover:text-primary"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClick(farm)}
                            className="hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Farm</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{deletingFarm?.name}</strong>? 
              This action cannot be undone and will remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingFarm(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
