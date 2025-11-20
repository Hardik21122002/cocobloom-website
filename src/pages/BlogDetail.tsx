import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getBlogPostBySlug } from "@/db/api";
import type { BlogPostWithAuthor } from "@/types/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, BookOpen } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPostWithAuthor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadPost();
    }
  }, [slug]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const data = await getBlogPostBySlug(slug!);
      
      if (!data) {
        toast.error("Blog post not found");
        navigate("/blog");
        return;
      }
      
      setPost(data);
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
              {post.author && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {post.author.full_name || "Anonymous"}
                  </div>
                </>
              )}
            </div>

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
            {post.image_url && (
              <div className="relative h-96 xl:h-[500px] rounded-xl overflow-hidden mb-12 shadow-lg">
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="text-foreground leading-relaxed whitespace-pre-wrap">
                {post.content}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-16 pt-8 border-t">
              <div className="flex items-center justify-between">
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
