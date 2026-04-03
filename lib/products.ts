export interface Product {
  slug: string;
  name: string;
  weight: string | null;
  priceGBP: number;
  priceUSD: number;
  description: string;
  badge: string | null;
  category: 'coffee' | 'accessories' | 'snacks' | 'bundles';
  images: string[];
}

export const products: Product[] = [
  {
    slug: "premium-blend-250g",
    name: "Premium Blend",
    weight: "250g",
    priceGBP: 7.99,
    priceUSD: 9.99,
    description: "80% Arabica & Robusta, 20% Chicory. Smooth, robust, and never bitter.",
    badge: "Best Seller",
    category: "coffee",
    images: []
  },
  {
    slug: "premium-blend-500g",
    name: "Premium Blend",
    weight: "500g",
    priceGBP: 13.99,
    priceUSD: 17.99,
    description: "The family size. Same iconic blend, more cups, more joy.",
    badge: null,
    category: "coffee",
    images: []
  },
  {
    slug: "brass-filter",
    name: "Traditional Brass Filter",
    weight: null,
    priceGBP: 17.00,
    priceUSD: 21.99,
    description: "Handcrafted brass coffee filter. The authentic way to brew your kaapi.",
    badge: "New",
    category: "accessories",
    images: []
  },
  {
    slug: "snack-bundle",
    name: "South Indian Snack Bundle",
    weight: null,
    priceGBP: 5.99,
    priceUSD: 7.99,
    description: "Crispy, crunchy, and bursting with authentic South Indian flavour.",
    badge: null,
    category: "snacks",
    images: []
  }
];
