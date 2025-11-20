import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const slides = [
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/94f91640-2eff-408a-9e5e-8005a591688f.jpg",
    title: "Fresh from Krishna's Farms",
    subtitle: "Premium Organic Coconuts",
    description: "Experience the divine taste of naturally grown coconuts from our certified organic farms",
    cta: "Shop Now",
    link: "/products"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/e0182deb-37fc-46ba-9b78-21fc44c15bcc.jpg",
    title: "Sustainable Farming",
    subtitle: "Nature's Best, Delivered Fresh",
    description: "Supporting local farmers while bringing you the finest coconut products",
    cta: "Explore Farms",
    link: "/farms"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/0f12ad64-04fc-48db-93aa-e2c7bfefd58c.jpg",
    title: "Pure & Natural",
    subtitle: "Handpicked with Care",
    description: "Every coconut is carefully selected to ensure premium quality and freshness",
    cta: "Learn More",
    link: "/about"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/28135fd4-a1d8-45f5-aa00-f5cef2a8a25f.jpg",
    title: "Traditional Methods",
    subtitle: "Heritage & Quality",
    description: "Preserving ancient farming wisdom while embracing modern sustainability",
    cta: "Our Story",
    link: "/about"
  },
  {
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/49f369ba-ef89-4240-84dc-c1882ba59351.jpg",
    title: "Farm to Your Door",
    subtitle: "Direct from Source",
    description: "Skip the middleman and get fresh coconuts delivered straight from our farms",
    cta: "Order Now",
    link: "/products"
  }
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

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
    <div className="relative h-[600px] xl:h-[700px] overflow-hidden bg-background">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">{slide.subtitle}</span>
              </div>
              
              <h1 className="text-5xl xl:text-7xl font-bold leading-tight">
                <span className="gradient-text">{slide.title}</span>
              </h1>
              
              <p className="text-lg xl:text-xl text-muted-foreground max-w-xl">
                {slide.description}
              </p>
              
              <div className="flex gap-4 pt-4">
                <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                  <Link to={slide.link}>{slide.cta}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="backdrop-blur-sm">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-background transition-all hover:scale-110 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-background transition-all hover:scale-110 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-8 bg-primary"
                : "w-2 bg-background/50 hover:bg-background/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
