import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";

export function FeaturedProducts() {
  const featured = PRODUCTS.slice(0, 8);

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Featured Products</h2>
        <p className="text-muted-foreground mt-2">Hand-picked selections just for you</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {featured.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>
    </section>
  );
}
