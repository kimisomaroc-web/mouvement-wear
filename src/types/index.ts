export type Locale = "fr" | "ar" | "en";

export interface ProductWithRelations {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc: string | null;
  price: number;
  originalPrice: number | null;
  brand: { id: string; name: string; slug: string };
  category: { id: string; name: string; slug: string };
  condition: { id: string; name: string; slug: string } | null;
  featured: boolean;
  published: boolean;
  inStock: boolean;
  tags: string;
  images: { id: string; url: string; alt: string | null; order: number }[];
  sizes: { size: { id: string; name: string }; stock: number }[];
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  size: string | null;
  quantity: number;
  name: string;
  price: number;
  image: string;
  slug: string;
}

export interface AdminSession {
  id: string;
  email: string;
  name: string;
  role: string;
}
