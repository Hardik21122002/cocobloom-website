import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { getSiteSettings, updateSiteSetting } from "@/db/api";

export function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [contactInfo, setContactInfo] = useState({
    phone: "",
    email: "",
    address: "",
  });
  const [socialMedia, setSocialMedia] = useState({
    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
  });
  const [businessHours, setBusinessHours] = useState({
    monday_friday: "",
    saturday: "",
    sunday: "",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await getSiteSettings();
      
      settings.forEach((setting) => {
        if (setting.key === 'contact_info') {
          setContactInfo(setting.value as any);
        } else if (setting.key === 'social_media') {
          setSocialMedia(setting.value as any);
        } else if (setting.key === 'business_hours') {
          setBusinessHours(setting.value as any);
        }
      });
    } catch (error) {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveContactInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteSetting('contact_info', contactInfo);
      toast.success("Contact information updated successfully");
    } catch (error) {
      toast.error("Failed to update contact information");
    }
  };

  const handleSaveSocialMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteSetting('social_media', socialMedia);
      toast.success("Social media links updated successfully");
    } catch (error) {
      toast.error("Failed to update social media links");
    }
  };

  const handleSaveBusinessHours = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteSetting('business_hours', businessHours);
      toast.success("Business hours updated successfully");
    } catch (error) {
      toast.error("Failed to update business hours");
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-soft glass-card">
        <CardHeader>
          <CardTitle className="gradient-text">Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveContactInfo} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={contactInfo.phone}
                onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                placeholder="+1 (234) 567-890"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={contactInfo.email}
                onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                placeholder="info@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Physical Address</Label>
              <Input
                id="address"
                value={contactInfo.address}
                onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                placeholder="123 Main Street, City, Country"
              />
            </div>
            <Button type="submit" className="gradient-primary border-none">
              Save Contact Information
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-none shadow-soft glass-card">
        <CardHeader>
          <CardTitle className="gradient-text">Social Media Links</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveSocialMedia} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook URL</Label>
                <Input
                  id="facebook"
                  value={socialMedia.facebook}
                  onChange={(e) => setSocialMedia({ ...socialMedia, facebook: e.target.value })}
                  placeholder="https://facebook.com/yourpage"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram URL</Label>
                <Input
                  id="instagram"
                  value={socialMedia.instagram}
                  onChange={(e) => setSocialMedia({ ...socialMedia, instagram: e.target.value })}
                  placeholder="https://instagram.com/yourpage"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter URL</Label>
                <Input
                  id="twitter"
                  value={socialMedia.twitter}
                  onChange={(e) => setSocialMedia({ ...socialMedia, twitter: e.target.value })}
                  placeholder="https://twitter.com/yourpage"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="youtube">YouTube URL</Label>
                <Input
                  id="youtube"
                  value={socialMedia.youtube}
                  onChange={(e) => setSocialMedia({ ...socialMedia, youtube: e.target.value })}
                  placeholder="https://youtube.com/yourchannel"
                />
              </div>
            </div>
            <Button type="submit" className="gradient-primary border-none">
              Save Social Media Links
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-none shadow-soft glass-card">
        <CardHeader>
          <CardTitle className="gradient-text">Business Hours</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveBusinessHours} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="monday_friday">Monday - Friday</Label>
              <Input
                id="monday_friday"
                value={businessHours.monday_friday}
                onChange={(e) => setBusinessHours({ ...businessHours, monday_friday: e.target.value })}
                placeholder="9:00 AM - 6:00 PM"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="saturday">Saturday</Label>
              <Input
                id="saturday"
                value={businessHours.saturday}
                onChange={(e) => setBusinessHours({ ...businessHours, saturday: e.target.value })}
                placeholder="10:00 AM - 4:00 PM"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sunday">Sunday</Label>
              <Input
                id="sunday"
                value={businessHours.sunday}
                onChange={(e) => setBusinessHours({ ...businessHours, sunday: e.target.value })}
                placeholder="Closed"
              />
            </div>
            <Button type="submit" className="gradient-primary border-none">
              Save Business Hours
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
