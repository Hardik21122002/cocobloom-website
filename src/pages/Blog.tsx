import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getBlogs, getBlogsCount } from "@/db/api";
import type { Blog } from "@/types/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Calendar, ArrowRight, Eye } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import Pagination from "@/components/common/Pagination";

const POSTS_PER_PAGE = 9;

export default function Blog() {
  const [posts, setPosts] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);

  useEffect(() => {
    loadPosts();
  }, [currentPage]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const [data, count] = await Promise.all([
        getBlogs({ 
          status: 'published',
          limit: POSTS_PER_PAGE,
          offset: (currentPage - 1) * POSTS_PER_PAGE
        }),
        getBlogsCount({ status: 'published' })
      ]);
      setPosts(data);
      setTotalPosts(count);
    } catch (error) {
      console.error("Error loading blog posts:", error);
      toast.error("Failed to load blog posts");
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-secondary to-primary text-primary-foreground py-20 xl:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djEyaC00VjM0aDR6bTAtMTB2OGgtNHYtOGg0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full mb-6">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Coconut Knowledge Hub</span>
            </div>
            <h1 className="text-4xl xl:text-6xl font-bold mb-6">
              Stories, Tips & Insights
            </h1>
            <p className="text-lg xl:text-xl text-primary-foreground/90">
              Discover the world of coconuts through our articles, recipes, and expert guides
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-56 w-full bg-muted" />
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 bg-muted" />
                    <Skeleton className="h-4 w-1/2 bg-muted" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full bg-muted" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Posts Yet</h3>
              <p className="text-muted-foreground">
                Check back soon for exciting content about coconuts!
              </p>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {posts[0] && (
                <Card className="mb-12 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                  <div className="grid grid-cols-1 xl:grid-cols-2">
                    <div className="relative h-96 xl:h-auto overflow-hidden bg-muted">
                      {posts[0].featured_image ? (
                        <img
                          src={posts[0].featured_image}
                          alt={posts[0].title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                          <BookOpen className="w-24 h-24 text-primary/40" />
                        </div>
                      )}
                      <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                        Featured
                      </Badge>
                    </div>
                    <div className="p-8 xl:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {posts[0].published_at && format(new Date(posts[0].published_at), "MMMM d, yyyy")}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {posts[0].views} views
                        </div>
                      </div>
                      <h2 className="text-3xl xl:text-4xl font-bold mb-4 group-hover:text-primary transition-colors">
                        {posts[0].title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-6 line-clamp-3">
                        {posts[0].excerpt}
                      </p>
                      {posts[0].tags && posts[0].tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {posts[0].tags.slice(0, 3).map((tag, idx) => (
                            <Badge key={idx} variant="outline">{tag}</Badge>
                          ))}
                        </div>
                      )}
                      <Link to={`/blog/${posts[0].slug}`}>
                        <Button size="lg" className="group/btn">
                          Read Article
                          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              )}

              {/* Other Posts */}
              {posts.length > 1 && (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  {posts.slice(1).map((post) => (
                    <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col">
                      <div className="relative h-56 overflow-hidden bg-muted">
                        {post.featured_image ? (
                          <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                            <BookOpen className="w-16 h-16 text-primary/40" />
                          </div>
                        )}
                      </div>
                      <CardHeader className="flex-grow">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.published_at && format(new Date(post.published_at), "MMM d, yyyy")}
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {post.views}
                          </div>
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-3">
                          {post.excerpt}
                        </CardDescription>
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {post.tags.slice(0, 2).map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                        )}
                      </CardHeader>
                      <CardContent>
                        <Link to={`/blog/${post.slug}`}>
                          <Button variant="outline" className="w-full group/btn">
                            Read More
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {!loading && totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
