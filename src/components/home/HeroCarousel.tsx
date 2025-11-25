import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getSiteSettings } from "@/db/api";

const defaultSlides = [
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/94f91640-2eff-408a-9e5e-8005a591688f.jpg",
    title: "Welcome to Our Store",
    subtitle: "Premium Organic Coconuts",
    description: "Experience nature's finest coconuts from our certified organic farms",
    cta: "Shop Now",
    link: "/products"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/e0182deb-37fc-46ba-9b78-21fc44c15bcc.jpg",
    title: "Sustainable Farming",
    subtitle: "Nature's Best, Delivered Fresh",
    description: "Supporting local farmers while bringing you premium quality",
    cta: "Explore",
    link: "/farms"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/0f12ad64-04fc-48db-93aa-e2c7bfefd58c.jpg",
    title: "Pure & Natural",
    subtitle: "Handpicked with Care",
    description: "Every coconut carefully selected for premium quality",
    cta: "Learn More",
    link: "/about"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/28135fd4-a1d8-45f5-aa00-f5cef2a8a25f.jpg",
    title: "Traditional Methods",
    subtitle: "Heritage & Quality",
    description: "Ancient farming wisdom meets modern sustainability",
    cta: "Our Story",
    link: "/about"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/49f369ba-ef89-4240-84dc-c1882ba59351.jpg",
    title: "Farm to Your Door",
    subtitle: "Direct from Source",
    description: "Fresh coconuts delivered straight from our farms",
    cta: "Order Now",
    link: "/products"
  }
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [siteName, setSiteName] = useState("Nariyelwala.com");
  const [slides, setSlides] = useState(defaultSlides);

  useEffect(() => {
    loadSiteName();
  }, []);

  const loadSiteName = async () => {
    try {
      const settings = await getSiteSettings();
      const siteNameSetting = settings.find((s) => s.key === 'site_name');
      if (siteNameSetting) {
        const name = typeof siteNameSetting.value === 'string' 
          ? siteNameSetting.value 
          : siteNameSetting.value;
        setSiteName(name);
        
        const updatedSlides = [...defaultSlides];
        updatedSlides[0] = {
          ...updatedSlides[0],
          title: `Welcome to ${name}`
        };
        setSlides(updatedSlides);
      }
    } catch (error) {
      console.error("Error loading site name:", error);
    }
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[500px] xl:h-[650px] overflow-hidden bg-gradient-to-b from-muted/30 to-background">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
          </div>

          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl space-y-8">
              <div className="inline-flex items-center gap-2 glass-primary px-5 py-2.5 rounded-full shadow-lg">
                <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
                <span className="text-sm font-bold text-primary tracking-wide">{slide.subtitle}</span>
              </div>
              
              <h1 className="text-4xl xl:text-6xl font-bold leading-tight">
                <span className="gradient-text">{slide.title}</span>
              </h1>
              
              <p className="text-base xl:text-xl text-muted-foreground max-w-xl leading-relaxed">
                {slide.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="gradient-primary border-none shadow-lg btn-enhanced btn-glow hover:scale-105">
                  <Link to={slide.link}>
                    {slide.cta}
                    <span className="ml-2">→</span>
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="glass-card hover:shadow-lg btn-shine transition-all">
                  <Link to="/contact">Get in Touch</Link>
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-8 h-8 rounded-lg glass-success flex items-center justify-center">
                    <span className="text-success">✓</span>
                  </div>
                  <span>100% Organic</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-8 h-8 rounded-lg glass-secondary flex items-center justify-center">
                    <span className="text-secondary">✓</span>
                  </div>
                  <span>Farm Fresh</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-8 h-8 rounded-lg glass-accent flex items-center justify-center">
                    <span className="text-accent">✓</span>
                  </div>
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 p-3 xl:p-4 rounded-xl glass-card hover:shadow-glow-primary transition-all hover:scale-110 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 xl:w-6 xl:h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 p-3 xl:p-4 rounded-xl glass-card hover:shadow-glow-primary transition-all hover:scale-110 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 xl:w-6 xl:h-6" />
      </button>

      <div className="absolute bottom-8 xl:bottom-12 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-10 gradient-primary shadow-glow-primary"
                : "w-2 bg-background/50 hover:bg-background/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
