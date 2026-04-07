import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { HeroSlider } from "@/components/HeroSlider";
import { FeaturesBar } from "@/components/FeaturesBar";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import { NewTrends } from "@/components/NewTrends";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { PromoBanner } from "@/components/PromoBanner";
import { HomeAppliances } from "@/components/HomeAppliances";
import { NewArrivals } from "@/components/NewArrivals";
import { TopBrands } from "@/components/TopBrands";
import { InfoSection } from "@/components/InfoSection";
import { Footer } from "@/components/Footer";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSlider />
        <FeaturesBar />
        <FeaturedCategories />
        <NewTrends />
        <FeaturedProducts />
        <PromoBanner />
        <HomeAppliances />
        <NewArrivals />
        <TopBrands />
        <InfoSection />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
