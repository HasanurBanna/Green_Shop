export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  imageAlt: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "New" | "Sale" | "Popular";
}

export const demoProducts: Product[] = [
  {
    id: "product-1",
    slug: "classic-cotton-shirt",
    name: "Classic Cotton Shirt",
    category: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700&q=85",
    imageAlt: "Classic men's cotton shirt",
    price: 1250,
    oldPrice: 1600,
    rating: 4.8,
    reviewCount: 124,
    badge: "Sale",
  },
  {
    id: "product-2",
    slug: "minimalist-womens-dress",
    name: "Minimalist Women's Dress",
    category: "Women's Fashion",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700&q=85",
    imageAlt: "Minimalist women's dress",
    price: 1850,
    rating: 4.9,
    reviewCount: 86,
    badge: "New",
  },
  {
    id: "product-3",
    slug: "premium-leather-handbag",
    name: "Premium Leather Handbag",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=85",
    imageAlt: "Premium leather handbag",
    price: 2450,
    oldPrice: 2900,
    rating: 4.7,
    reviewCount: 98,
    badge: "Popular",
  },
  {
    id: "product-4",
    slug: "casual-white-sneakers",
    name: "Casual White Sneakers",
    category: "Footwear",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
    imageAlt: "Casual sneakers",
    price: 2200,
    rating: 4.6,
    reviewCount: 72,
    badge: "New",
  },
  {
    id: "product-5",
    slug: "premium-summer-tshirt",
    name: "Premium Summer T-Shirt",
    category: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=85",
    imageAlt: "Premium summer t-shirt",
    price: 850,
    oldPrice: 1100,
    rating: 4.8,
    reviewCount: 156,
    badge: "Sale",
  },
  {
    id: "product-6",
    slug: "elegant-womens-handbag",
    name: "Elegant Women's Handbag",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700&q=85",
    imageAlt: "Elegant women's handbag",
    price: 1950,
    rating: 4.7,
    reviewCount: 63,
    badge: "New",
  },
  {
    id: "product-7",
    slug: "modern-sunglasses",
    name: "Modern Sunglasses",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&q=85",
    imageAlt: "Modern sunglasses",
    price: 950,
    oldPrice: 1250,
    rating: 4.5,
    reviewCount: 45,
    badge: "Sale",
  },
  {
    id: "product-8",
    slug: "casual-denim-jacket",
    name: "Casual Denim Jacket",
    category: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=85",
    imageAlt: "Casual denim jacket",
    price: 2750,
    rating: 4.9,
    reviewCount: 112,
    badge: "New",
  },
];
