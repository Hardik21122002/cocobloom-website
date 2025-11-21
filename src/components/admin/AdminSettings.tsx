import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { getSiteSettings, updateSiteSetting } from "@/db/api";

export function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [savingSiteName, setSavingSiteName] = useState(false);
  const [savingContact, setSavingContact] = useState(false);
  const [savingSocial, setSavingSocial] = useState(false);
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

  const handleSaveSiteName = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSiteName(true);
    console.log("📤 Saving site name:", settings.site_name);
    
    try {
      await updateSiteSetting('site_name', JSON.parse(`"${settings.site_name}"`));
      console.log("✅ Site name saved successfully");
      toast.success("Site name updated successfully! Refresh the page to see changes.");
      await loadSettings();
    } catch (error: any) {
      console.error("❌ Error saving site name:", error);
      toast.error(error?.message || "Failed to save site name");
    } finally {
      setSavingSiteName(false);
    }
  };

  const handleSaveContactInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingContact(true);
    console.log("📤 Saving contact info...");
    
    try {
      await updateSiteSetting('contact_phone', JSON.parse(`"${settings.contact_phone}"`));
      await updateSiteSetting('contact_email', JSON.parse(`"${settings.contact_email}"`));
      await updateSiteSetting('contact_address', JSON.parse(`"${settings.contact_address}"`));
      console.log("✅ Contact info saved successfully");
      toast.success("Contact information updated successfully! Refresh the page to see changes.");
      await loadSettings();
    } catch (error: any) {
      console.error("❌ Error saving contact info:", error);
      toast.error(error?.message || "Failed to save contact information");
    } finally {
      setSavingContact(false);
    }
  };

  const handleSaveSocialMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSocial(true);
    console.log("📤 Saving social media links...");
    
    try {
      await updateSiteSetting('facebook_url', JSON.parse(`"${settings.facebook_url}"`));
      await updateSiteSetting('instagram_url', JSON.parse(`"${settings.instagram_url}"`));
      await updateSiteSetting('twitter_url', JSON.parse(`"${settings.twitter_url}"`));
      console.log("✅ Social media links saved successfully");
      toast.success("Social media links updated successfully! Refresh the page to see changes.");
      await loadSettings();
    } catch (error: any) {
      console.error("❌ Error saving social media:", error);
      toast.error(error?.message || "Failed to save social media links");
    } finally {
      setSavingSocial(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Site Name Card */}
      <Card className="border-none shadow-glow glass-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
        <CardHeader className="relative z-10">
          <CardTitle className="gradient-text text-2xl mb-1">🌐 Website Name</CardTitle>
          <p className="text-sm text-muted-foreground">Update your website name and branding</p>
        </CardHeader>
        <CardContent className="relative z-10">
          <form onSubmit={handleSaveSiteName} className="space-y-4">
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
            <Button 
              type="submit" 
              disabled={savingSiteName}
              className="gradient-primary border-none shadow-glow hover:shadow-primary/50 hover:scale-105 transition-all duration-300"
            >
              {savingSiteName ? "💾 Saving..." : "💾 Save Website Name"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Contact Information Card */}
      <Card className="border-none shadow-glow glass-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-secondary/5 to-transparent rounded-full blur-3xl" />
        <CardHeader className="relative z-10">
          <CardTitle className="gradient-text text-2xl mb-1">📞 Contact Information</CardTitle>
          <p className="text-sm text-muted-foreground">Update your business contact details</p>
        </CardHeader>
        <CardContent className="relative z-10">
          <form onSubmit={handleSaveContactInfo} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contact_phone">Phone Number</Label>
              <Input
                id="contact_phone"
                value={settings.contact_phone}
                onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                placeholder="+91 1234567890"
                className="border-secondary/20 focus:border-secondary/50 transition-colors"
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
                className="border-secondary/20 focus:border-secondary/50 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact_address">Physical Address</Label>
              <Textarea
                id="contact_address"
                value={settings.contact_address}
                onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })}
                placeholder="31, E - Block, Sarthi Avenue, Ramdevnagar Cross Road&#10;Satellite AHMEDABAD, GUJARAT 380015"
                rows={4}
                className="border-secondary/20 focus:border-secondary/50 transition-colors resize-none"
              />
              <p className="text-xs text-muted-foreground">You can enter multi-line address. Press Enter for new line.</p>
            </div>
            <Button 
              type="submit" 
              disabled={savingContact}
              className="gradient-secondary border-none shadow-glow hover:shadow-secondary/50 hover:scale-105 transition-all duration-300"
            >
              {savingContact ? "💾 Saving..." : "💾 Save Contact Information"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Social Media Card */}
      <Card className="border-none shadow-glow glass-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent/5 to-transparent rounded-full blur-3xl" />
        <CardHeader className="relative z-10">
          <CardTitle className="gradient-text text-2xl mb-1">🔗 Social Media Links</CardTitle>
          <p className="text-sm text-muted-foreground">Connect your social media profiles</p>
        </CardHeader>
        <CardContent className="relative z-10">
          <form onSubmit={handleSaveSocialMedia} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="facebook_url">Facebook URL</Label>
                <Input
                  id="facebook_url"
                  value={settings.facebook_url}
                  onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
                  placeholder="https://facebook.com/cocobloom"
                  className="border-accent/20 focus:border-accent/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram_url">Instagram URL</Label>
                <Input
                  id="instagram_url"
                  value={settings.instagram_url}
                  onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                  placeholder="https://instagram.com/cocobloom"
                  className="border-accent/20 focus:border-accent/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="twitter_url">Twitter URL</Label>
                <Input
                  id="twitter_url"
                  value={settings.twitter_url}
                  onChange={(e) => setSettings({ ...settings, twitter_url: e.target.value })}
                  placeholder="https://twitter.com/cocobloom"
                  className="border-accent/20 focus:border-accent/50 transition-colors"
                />
              </div>
            </div>
            <Button 
              type="submit" 
              disabled={savingSocial}
              className="bg-gradient-to-r from-accent to-accent/80 text-white border-none shadow-glow hover:shadow-accent/50 hover:scale-105 transition-all duration-300"
            >
              {savingSocial ? "💾 Saving..." : "💾 Save Social Media Links"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Help Card */}
      <Card className="border-none shadow-glow glass-card bg-primary/5">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-lg gradient-text">💡 Important Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>After saving any setting, <strong>refresh the page (F5)</strong> to see changes in header and footer</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Each section has its own save button - update them separately as needed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>For multi-line addresses, press Enter to create new lines in the address field</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Check browser console (F12) for detailed logs if something doesn't work</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
