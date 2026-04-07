import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";

const TABS = ["All", "Kitchen", "Living Room", "Bedroom"];

const APPLIANCES = [
  { id: "a1", name: "Dyson V15 Detect Vacuum", price: 749, originalPrice: 849, discount: 12, category: "Living Room", brand: "Dyson", image: "DV" },
  { id: "a2", name: "Ninja Air Fryer Pro", price: 199, originalPrice: 249, discount: 20, category: "Kitchen", brand: "Ninja", image: "NA" },
  { id: "a3", name: "Philips Hue Starter Kit", price: 129, category: "Bedroom", brand: "Philips", image: "PH" },
  { id: "a4", name: "iRobot Roomba j7+", price: 599, originalPrice: 699, discount: 14, category: "Living Room", brand: "iRobot", image: "IR" },
  { id: "a5", name: "KitchenAid Stand Mixer", price: 449, category: "Kitchen", brand: "KitchenAid", image: "KA" },
  { id: "a6", name: "Dyson Pure Cool Tower", price: 549, category: "Bedroom", brand: "Dyson", image: "DC" },
  { id: "a7", name: "Instant Pot Duo Plus", price: 89, originalPrice: 119, discount: 25, category: "Kitchen", brand: "Instant Pot", image: "IP" },
  { id: "a8", name: "Samsung Smart Fridge", price: 1899, category: "Kitchen", brand: "Samsung", image: "SF" },
];

export function HomeAppliances() {
  const [activeTab, setActiveTab] = useState("All");
  const filtered = activeTab === "All" ? APPLIANCES : APPLIANCES.filter((p) => p.category === activeTab);

  return (
    <section className="bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Home Appliances</h2>
          <p className="text-muted-foreground mt-2">Upgrade your home with smart devices</p>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/30"
              }`}
              data-testid={`tab-appliance-${tab.toLowerCase().replace(" ", "-")}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx + 8} />
          ))}
        </div>
      </div>
    </section>
  );
}
