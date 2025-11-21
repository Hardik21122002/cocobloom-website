import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { Trash2, Download } from "lucide-react";
import { getAllNewsletterSubscribers, deleteNewsletterSubscriber } from "@/db/api";
import type { NewsletterSubscriber } from "@/types/types";

export function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscribers();
  }, []);

  const loadSubscribers = async () => {
    try {
      const data = await getAllNewsletterSubscribers();
      setSubscribers(data);
    } catch (error: any) {
      console.error("Error loading newsletter subscribers:", error);
      toast.error(error?.message || "Failed to load newsletter subscribers");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this subscriber?")) return;

    try {
      await deleteNewsletterSubscriber(id);
      toast.success("Subscriber deleted successfully");
      loadSubscribers();
    } catch (error: any) {
      console.error("Error deleting subscriber:", error);
      toast.error(error?.message || "Failed to delete subscriber");
    }
  };

  const handleExport = () => {
    const csv = [
      ['Email', 'Subscribed At'],
      ...subscribers.map(sub => [
        sub.email,
        new Date(sub.subscribed_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `newsletter-subscribers-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Subscribers exported successfully");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card className="border-none shadow-glow glass-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
      <CardHeader className="flex flex-row items-center justify-between relative z-10">
        <div>
          <CardTitle className="gradient-text text-2xl mb-1">Newsletter Subscribers</CardTitle>
          <p className="text-sm text-muted-foreground">Manage your email subscribers list</p>
        </div>
        <Button 
          onClick={handleExport} 
          className="gradient-primary border-none shadow-glow hover:shadow-primary/50 hover:scale-105 transition-all duration-300 group"
        >
          <Download className="mr-2 h-4 w-4 group-hover:translate-y-1 transition-transform duration-300" />
          Export CSV
        </Button>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8">Loading subscribers...</div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email Address</TableHead>
                  <TableHead>Subscribed At</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscribers.map((subscriber) => (
                  <TableRow key={subscriber.id}>
                    <TableCell className="font-medium">{subscriber.email}</TableCell>
                    <TableCell>{formatDate(subscriber.subscribed_at)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(subscriber.id)}
                        className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-300 hover:scale-110"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {subscribers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No subscribers yet
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
