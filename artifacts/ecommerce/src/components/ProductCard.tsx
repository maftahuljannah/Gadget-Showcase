import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/data";

const BG_COLORS = [
  "bg-orange-50", "bg-blue-50", "bg-purple-50", "bg-emerald-50",
  "bg-rose-50", "bg-amber-50", "bg-cyan-50", "bg-indigo-50",
];

const TEXT_COLORS = [
  "text-orange-600", "text-blue-600", "text-purple-600", "text-emerald-600",
  "text-rose-600", "text-amber-600", "text-cyan-600", "text-indigo-600",
];

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const colorIdx = index % BG_COLORS.length;

  return (
    <div
      className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      data-testid={`card-product-${product.id}`}
    >
      {product.discount && (
        <Badge className="absolute top-3 left-3 z-10 bg-destructive text-destructive-foreground font-semibold text-xs">
          -{product.discount}%
        </Badge>
      )}
      {product.isNew && (
        <Badge className="absolute top-3 right-3 z-10 bg-secondary text-secondary-foreground font-semibold text-xs">
          NEW
        </Badge>
      )}

      <div className={`relative h-48 ${BG_COLORS[colorIdx]} flex items-center justify-center overflow-hidden`}>
        <span className={`text-5xl font-black ${TEXT_COLORS[colorIdx]} opacity-30 group-hover:scale-110 transition-transform duration-500`}>
          {product.image}
        </span>
      </div>

      <div className="p-4 space-y-3">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{product.brand}</p>
        <h3 className="font-semibold text-foreground text-sm leading-tight line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>
        <Button
          className="w-full gap-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium group-hover:shadow-md transition-all"
          data-testid={`button-add-to-cart-${product.id}`}
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
