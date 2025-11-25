import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getBlogBySlug, incrementBlogViews } from "@/db/api";
import type { Blog } from "@/types/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, Eye, BookOpen, Share2 } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadPost();
    }
  }, [slug]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const data = await getBlogBySlug(slug!);
      
      if (!data) {
        toast.error("Blog post not found");
        navigate("/blog");
        return;
      }

      if (data.status !== 'published') {
        toast.error("This blog post is not available");
        navigate("/blog");
        return;
      }
      
      setPost(data);
      
      // Increment view count
      try {
        await incrementBlogViews(data.id);
      } catch (error) {
        console.error("Error incrementing views:", error);
      }
    } catch (error) {
      console.error("Error loading blog post:", error);
      toast.error("Failed to load blog post");
      navigate("/blog");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-8 bg-muted" />
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-12 w-3/4 mb-4 bg-muted" />
            <Skeleton className="h-6 w-1/2 mb-8 bg-muted" />
            <Skeleton className="h-96 w-full mb-8 bg-muted" />
            <Skeleton className="h-64 w-full bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-muted/20">
        <div className="container mx-auto px-4 py-6">
          <Link to="/blog">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              {post.published_at && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(post.published_at), "MMMM d, yyyy")}
                </div>
              )}
              <span>•</span>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                {post.views} views
              </div>
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag, idx) => (
                  <Badge key={idx} variant="secondary">{tag}</Badge>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl xl:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            <Separator className="mb-8" />

            {/* Featured Image */}
            {post.featured_image && (
              <div className="relative h-96 xl:h-[500px] rounded-xl overflow-hidden mb-12 shadow-lg">
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <div 
                className="text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* Footer */}
            <div className="mt-16 pt-8 border-t">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <Link to="/blog">
                  <Button variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    More Articles
                  </Button>
                </Link>
                <Link to="/products">
                  <Button>
                    Shop Coconut Products
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
