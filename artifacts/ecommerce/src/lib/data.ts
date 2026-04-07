export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  brand: string;
  isNew?: boolean;
  isTrending?: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
};

export type Brand = {
  name: string;
  logo: string;
};

export type Slide = {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  bgColor: string;
  image?: string;
};

export const CATEGORIES: Category[] = [
  { id: "smartphones", name: "Smartphones", icon: "Smartphone" },
  { id: "tablets", name: "Tablets", icon: "Tablet" },
  { id: "laptops", name: "Laptops", icon: "Laptop" },
  { id: "headphones", name: "Headphones", icon: "Headphones" },
  { id: "smartwatches", name: "Smart Watches", icon: "Watch" },
  { id: "cameras", name: "Cameras", icon: "Camera" },
  { id: "gaming", name: "Gaming", icon: "Gamepad" },
  { id: "accessories", name: "Accessories", icon: "Cable" },
];

export const BRANDS: Brand[] = [
  { name: "Apple", logo: "Apple" },
  { name: "Samsung", logo: "Samsung" },
  { name: "Xiaomi", logo: "Xiaomi" },
  { name: "Sony", logo: "Sony" },
  { name: "LG", logo: "LG" },
];

export const SLIDES: Slide[] = [
  {
    id: "1",
    title: "iPhone 15 Pro Max",
    subtitle: "Titanium. So strong. So light. So Pro.",
    ctaText: "Buy Now",
    bgColor: "bg-zinc-900",
  },
  {
    id: "2",
    title: "Sony WH-1000XM5",
    subtitle: "Industry-leading noise cancellation.",
    ctaText: "Shop Audio",
    bgColor: "bg-blue-900",
  },
  {
    id: "3",
    title: "MacBook Pro M3",
    subtitle: "Mind-blowing. Head-turning.",
    ctaText: "Discover M3",
    bgColor: "bg-stone-800",
  },
];

export const PRODUCTS: Product[] = [
  { id: "1", name: "iPhone 15 Pro", price: 999, category: "smartphones", brand: "Apple", isNew: true, isTrending: true, image: "IP" },
  { id: "2", name: "Samsung Galaxy S24 Ultra", price: 1199, originalPrice: 1299, discount: 8, category: "smartphones", brand: "Samsung", isTrending: true, image: "SG" },
  { id: "3", name: "Sony WH-1000XM5", price: 348, category: "headphones", brand: "Sony", isTrending: true, image: "SW" },
  { id: "4", name: "MacBook Pro 14\"", price: 1599, category: "laptops", brand: "Apple", isNew: true, image: "MP" },
  { id: "5", name: "iPad Pro 12.9\"", price: 1099, originalPrice: 1199, discount: 8, category: "tablets", brand: "Apple", image: "IP" },
  { id: "6", name: "AirPods Pro 2", price: 249, category: "headphones", brand: "Apple", isTrending: true, image: "AP" },
  { id: "7", name: "LG C3 OLED TV", price: 1499, originalPrice: 1799, discount: 17, category: "tv", brand: "LG", image: "LG" },
  { id: "8", name: "PlayStation 5", price: 499, category: "gaming", brand: "Sony", isTrending: true, image: "PS" },
  { id: "9", name: "Xbox Series X", price: 499, category: "gaming", brand: "Microsoft", image: "XB" },
  { id: "10", name: "Nintendo Switch OLED", price: 349, category: "gaming", brand: "Nintendo", image: "NS" },
  { id: "11", name: "Samsung Galaxy Watch 6", price: 299, category: "smartwatches", brand: "Samsung", isNew: true, image: "SW" },
  { id: "12", name: "Apple Watch Series 9", price: 399, category: "smartwatches", brand: "Apple", image: "AW" },
  { id: "13", name: "Bose QuietComfort 45", price: 279, originalPrice: 329, discount: 15, category: "headphones", brand: "Bose", image: "BQ" },
  { id: "14", name: "Dyson V15 Detect", price: 749, category: "home", brand: "Dyson", image: "DV" },
  { id: "15", name: "Philips Hue Smart Bulb", price: 49, category: "smart home", brand: "Philips", image: "PH" },
  { id: "16", name: "Ninja Air Fryer", price: 199, originalPrice: 249, discount: 20, category: "home", brand: "Ninja", image: "NA" },
];
