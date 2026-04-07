import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";

export function NewTrends() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trendingProducts = PRODUCTS.filter((p) => p.isTrending);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Trending Now</h2>
          <p className="text-muted-foreground mt-1">The hottest tech picks right now</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="rounded-full" onClick={() => scroll("left")}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full" onClick={() => scroll("right")}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {trendingProducts.map((product, idx) => (
          <div key={product.id} className="flex-shrink-0 w-[260px] snap-start">
            <ProductCard product={product} index={idx} />
          </div>
        ))}
      </div>
    </section>
  );
}
