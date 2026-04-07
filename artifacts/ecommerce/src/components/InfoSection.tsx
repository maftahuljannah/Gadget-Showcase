import { Truck, Shield, CreditCard, Users } from "lucide-react";

const INFO_CARDS = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Enjoy free standard shipping on all orders over $50. Fast, reliable delivery right to your doorstep.",
  },
  {
    icon: Shield,
    title: "2-Year Warranty",
    description: "All products come with a comprehensive 2-year warranty. Shop with complete peace of mind.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Your transactions are protected with bank-level encryption. We accept all major payment methods.",
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Our tech experts are available 24/7 to help you choose the right products and resolve any issues.",
  },
];

export function InfoSection() {
  return (
    <section className="bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Why Choose TechVault</h2>
          <p className="text-muted-foreground mt-2">We go above and beyond for our customers</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INFO_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                <card.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
