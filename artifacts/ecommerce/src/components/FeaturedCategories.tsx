import { Smartphone, Tablet, Laptop, Headphones, Watch, Camera, Gamepad, Cable } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

const ICON_MAP: Record<string, typeof Smartphone> = {
  Smartphone, Tablet, Laptop, Headphones, Watch, Camera, Gamepad, Cable,
};

export function FeaturedCategories() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Shop by Category</h2>
        <p className="text-muted-foreground mt-2">Browse our wide range of electronics</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.icon] || Smartphone;
          return (
            <button
              key={cat.id}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
              data-testid={`category-${cat.id}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                <Icon className="h-7 w-7 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-sm font-medium text-foreground">{cat.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
