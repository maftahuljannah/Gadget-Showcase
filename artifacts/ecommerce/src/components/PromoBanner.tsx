import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-secondary to-primary p-8 md:p-12 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,_white_0%,_transparent_50%)]" />
        <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-white/5 blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
              <Zap className="h-5 w-5 text-yellow-300 fill-yellow-300" />
              <span className="text-sm font-semibold uppercase tracking-wider text-white/90">Limited Time Offer</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-2">
              Up to 28% Off
            </h2>
            <p className="text-lg text-white/80 max-w-md">
              Smart Home Devices, Air Fryers, and more. Don't miss out on these exclusive deals.
            </p>
          </div>
          <Button
            size="lg"
            className="bg-white text-secondary hover:bg-white/90 font-bold rounded-full px-10 shadow-xl hover:scale-105 transition-transform text-base"
          >
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  );
}
