import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";

const BRAND_TABS = ["All", "Apple", "Samsung", "Xiaomi", "Sony", "LG"];

const BRAND_PRODUCTS = [
  ...PRODUCTS,
  { id: "b1", name: "Xiaomi 14 Ultra", price: 899, category: "smartphones", brand: "Xiaomi", image: "X1" },
  { id: "b2", name: "Xiaomi Pad 6", price: 349, originalPrice: 399, discount: 13, category: "tablets", brand: "Xiaomi", image: "XP" },
  { id: "b3", name: "LG Gram 17", price: 1299, category: "laptops", brand: "LG", image: "LG" },
  { id: "b4", name: "Sony A7 IV Camera", price: 2498, category: "cameras", brand: "Sony", image: "SA" },
];

export function TopBrands() {
  const [activeBrand, setActiveBrand] = useState("All");
  const filtered = activeBrand === "All" ? BRAND_PRODUCTS.slice(0, 8) : BRAND_PRODUCTS.filter((p) => p.brand === activeBrand);

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Top Brand Products</h2>
        <p className="text-muted-foreground mt-2">Shop from the brands you trust</p>
      </div>

      <div className="flex justify-center gap-2 mb-8 flex-wrap">
        {BRAND_TABS.map((brand) => (
          <button
            key={brand}
            onClick={() => setActiveBrand(brand)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeBrand === brand
                ? "bg-secondary text-secondary-foreground shadow-md"
                : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-secondary/30"
            }`}
            data-testid={`tab-brand-${brand.toLowerCase()}`}
          >
            {brand}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx + 2} />
        ))}
      </div>
    </section>
  );
}
