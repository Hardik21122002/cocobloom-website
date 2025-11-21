import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { getSiteSettings, updateSiteSetting } from "@/db/api";

export function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    site_name: "CocoBloom",
    contact_phone: "+91 1234567890",
    contact_email: "info@cocobloom.com",
    contact_address: "123 Coconut Lane, Kerala, India",
    facebook_url: "https://facebook.com/cocobloom",
    instagram_url: "https://instagram.com/cocobloom",
    twitter_url: "https://twitter.com/cocobloom",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    console.log("📥 Loading settings...");
    try {
      const data = await getSiteSettings();
      console.log("✅ Loaded settings:", data);
      
      const settingsMap: Record<string, string> = {};
      data.forEach((setting) => {
        // Handle JSONB values - they might be strings or objects
        const value = typeof setting.value === 'string' 
          ? setting.value 
          : JSON.stringify(setting.value).replace(/^"|"$/g, '');
        settingsMap[setting.key] = value;
      });
      
      setSettings((prev) => ({ ...prev, ...settingsMap }));
      console.log("✅ Settings state updated:", settingsMap);
    } catch (error) {
      console.error("❌ Error loading settings:", error);
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSetting = async (key: string, value: string) => {
    setSaving(true);
    console.log(`📤 Updating setting: ${key} = ${value}`);
    try {
      // Store as JSON string
      await updateSiteSetting(key, JSON.parse(`"${value}"`));
      console.log(`✅ Setting ${key} updated successfully`);
      toast.success(`${key.replace(/_/g, ' ')} updated successfully`);
      
      // Reload settings to verify
      await loadSettings();
    } catch (error: any) {
      console.error(`❌ Error updating ${key}:`, error);
      toast.error(error?.message || `Failed to update ${key.replace(/_/g, ' ')}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    console.log("📤 Saving all settings...", settings);
    
    try {
      // Update each setting individually
      for (const [key, value] of Object.entries(settings)) {
        await updateSiteSetting(key, JSON.parse(`"${value}"`));
      }
      
      console.log("✅ All settings saved successfully");
      toast.success("All settings updated successfully! Refresh the page to see changes.");
      
      // Reload settings to verify
      await loadSettings();
    } catch (error: any) {
      console.error("❌ Error saving settings:", error);
      toast.error(error?.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-glow glass-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
        <CardHeader className="relative z-10">
          <CardTitle className="gradient-text text-2xl mb-1">🌐 Site Settings</CardTitle>
          <p className="text-sm text-muted-foreground">Update your website name and branding</p>
        </CardHeader>
        <CardContent className="relative z-10">
          <form onSubmit={handleSaveAll} className="space-y-6">
            {/* Site Name */}
            <div className="space-y-2">
              <Label htmlFor="site_name" className="text-base font-semibold">Website Name</Label>
              <Input
                id="site_name"
                value={settings.site_name}
                onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                placeholder="CocoBloom"
                className="border-primary/20 focus:border-primary/50 transition-colors text-lg"
              />
              <p className="text-xs text-muted-foreground">This name appears in the header, footer, and page titles</p>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4 gradient-text">📞 Contact Information</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contact_phone">Phone Number</Label>
                  <Input
                    id="contact_phone"
                    value={settings.contact_phone}
                    onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                    placeholder="+91 1234567890"
                    className="border-primary/20 focus:border-primary/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact_email">Email Address</Label>
                  <Input
                    id="contact_email"
                    type="email"
                    value={settings.contact_email}
                    onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                    placeholder="info@cocobloom.com"
                    className="border-primary/20 focus:border-primary/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact_address">Physical Address</Label>
                  <Input
                    id="contact_address"
                    value={settings.contact_address}
                    onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })}
                    placeholder="123 Coconut Lane, Kerala, India"
                    className="border-primary/20 focus:border-primary/50 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4 gradient-text-secondary">🔗 Social Media Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="facebook_url">Facebook URL</Label>
                  <Input
                    id="facebook_url"
                    value={settings.facebook_url}
                    onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
                    placeholder="https://facebook.com/cocobloom"
                    className="border-secondary/20 focus:border-secondary/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram_url">Instagram URL</Label>
                  <Input
                    id="instagram_url"
                    value={settings.instagram_url}
                    onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                    placeholder="https://instagram.com/cocobloom"
                    className="border-secondary/20 focus:border-secondary/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="twitter_url">Twitter URL</Label>
                  <Input
                    id="twitter_url"
                    value={settings.twitter_url}
                    onChange={(e) => setSettings({ ...settings, twitter_url: e.target.value })}
                    placeholder="https://twitter.com/cocobloom"
                    className="border-secondary/20 focus:border-secondary/50 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button 
                type="submit" 
                disabled={saving}
                className="gradient-primary border-none shadow-glow hover:shadow-primary/50 hover:scale-105 transition-all duration-300 flex-1"
              >
                {saving ? "💾 Saving..." : "💾 Save All Settings"}
              </Button>
              <Button 
                type="button"
                variant="outline"
                onClick={loadSettings}
                disabled={saving}
                className="border-primary/20 hover:border-primary/50"
              >
                🔄 Reload
              </Button>
            </div>
            
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mt-4">
              <p className="text-sm text-muted-foreground">
                💡 <strong>Tip:</strong> After saving settings, refresh the page to see changes in the header and footer.
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
