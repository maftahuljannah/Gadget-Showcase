import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SLIDES } from "@/lib/data";

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative overflow-hidden bg-zinc-950 text-white md:rounded-2xl mx-auto container px-0 md:px-4 mt-0 md:mt-6 shadow-2xl h-[400px] md:h-[500px]">
      <div 
        className="flex transition-transform duration-700 ease-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {SLIDES.map((slide, index) => (
          <div 
            key={slide.id}
            className={`w-full flex-shrink-0 h-full flex items-center relative overflow-hidden ${slide.bgColor}`}
          >
            {/* Decorative background elements */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1)_0%,_transparent_60%)]"></div>
            
            <div className="container mx-auto px-8 md:px-16 flex flex-col items-start justify-center z-10 space-y-6">
              <div 
                className={`transition-all duration-700 delay-100 ${currentSlide === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wider uppercase mb-4">
                  New Release
                </span>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance mb-2">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-2xl text-white/80 max-w-xl font-light">
                  {slide.subtitle}
                </p>
              </div>
              
              <div className={`transition-all duration-700 delay-300 ${currentSlide === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-8 shadow-lg shadow-primary/25 border-0 hover:scale-105 transition-transform">
                  {slide.ctaText}
                </Button>
              </div>
            </div>
            
            {/* Abstract visual for the product (since we don't have images) */}
            <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden md:flex items-center justify-center opacity-50 transition-all duration-1000 ${currentSlide === index ? 'translate-x-0 scale-100' : 'translate-x-32 scale-90'}`}>
              <div className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-white/5 to-white/20 blur-3xl"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-8 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={prevSlide}
          className="rounded-full bg-black/20 hover:bg-black/40 text-white border border-white/10 backdrop-blur-sm"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={nextSlide}
          className="rounded-full bg-black/20 hover:bg-black/40 text-white border border-white/10 backdrop-blur-sm"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentSlide === index ? "bg-white w-8" : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
