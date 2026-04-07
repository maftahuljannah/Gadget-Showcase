import { useState } from "react";
import { Link } from "wouter";
import { Search, User, ShoppingCart, Menu, X, Smartphone, Tablet, Laptop, Headphones, Watch, Camera, Gamepad, Cable } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const MENU_ITEMS = [
  { name: "Phones", icon: Smartphone },
  { name: "Tablets", icon: Tablet },
  { name: "Accessories", icon: Cable },
  { name: "Smart Watch", icon: Watch },
  { name: "Laptop", icon: Laptop },
  { name: "Audio", icon: Headphones },
  { name: "Gaming", icon: Gamepad },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Top Header */}
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight text-primary">Tech<span className="text-secondary">Vault</span></span>
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-2xl items-center relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for products, brands and more..."
              className="w-full pl-10 pr-4 rounded-full bg-muted/50 border-transparent focus-visible:ring-primary/20 focus-visible:border-primary transition-all duration-300"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex hover:text-primary transition-colors">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative hover:text-primary transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary hover:bg-primary">
                3
              </Badge>
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="pb-3 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full pl-10 rounded-full bg-muted/50 border-transparent"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 h-12 text-sm font-medium overflow-x-auto no-scrollbar">
          {MENU_ITEMS.map((item) => (
            <Link key={item.name} href={`/category/${item.name.toLowerCase()}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors relative group py-2 whitespace-nowrap">
              <item.icon className="h-4 w-4" />
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col p-4">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={`/category/${item.name.toLowerCase()}`}
                className="flex items-center gap-3 py-3 px-2 text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
