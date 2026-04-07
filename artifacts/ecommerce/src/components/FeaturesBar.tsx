import { Truck, RotateCcw, BadgeDollarSign, Headset } from "lucide-react";

const FEATURES = [
  { icon: Truck, title: "Fast Delivery", description: "Free shipping on orders over $50" },
  { icon: RotateCcw, title: "Easy Returns", description: "30-day hassle-free returns" },
  { icon: BadgeDollarSign, title: "Best Price", description: "Price match guarantee" },
  { icon: Headset, title: "24/7 Support", description: "Round-the-clock assistance" },
];

export function FeaturesBar() {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <feature.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground">{feature.title}</h3>
              <p className="text-xs text-muted-foreground">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
