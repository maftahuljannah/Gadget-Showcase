import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";

const NEW_ARRIVALS = [
  { id: "n1", name: "Apple Vision Pro", price: 3499, category: "vr", brand: "Apple", isNew: true, image: "VP" },
  { id: "n2", name: "Samsung Galaxy Ring", price: 399, category: "smartwatches", brand: "Samsung", isNew: true, image: "GR" },
  { id: "n3", name: "Google Pixel 8 Pro", price: 999, category: "smartphones", brand: "Google", isNew: true, image: "GP" },
  { id: "n4", name: "DJI Mini 4 Pro", price: 759, category: "cameras", brand: "DJI", isNew: true, image: "DM" },
  { id: "n5", name: "Meta Quest 3", price: 499, category: "vr", brand: "Meta", isNew: true, image: "MQ" },
  { id: "n6", name: "Sonos Era 300", price: 449, category: "audio", brand: "Sonos", isNew: true, image: "SE" },
  { id: "n7", name: "Nothing Phone (2)", price: 599, category: "smartphones", brand: "Nothing", isNew: true, image: "NP" },
  { id: "n8", name: "Steam Deck OLED", price: 549, category: "gaming", brand: "Valve", isNew: true, image: "SD" },
];

export function NewArrivals() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">New Arrivals</h2>
          <p className="text-muted-foreground mt-1">Just landed in our store</p>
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
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {NEW_ARRIVALS.map((product, idx) => (
          <div key={product.id} className="flex-shrink-0 w-[260px] snap-start">
            <ProductCard product={product} index={idx + 4} />
          </div>
        ))}
      </div>
    </section>
  );
}
