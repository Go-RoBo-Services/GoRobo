export interface Product {
  id: string;
  name: string;
  category: string;
  rawCategory?: string;
  sku?: string;
  price: number;
  mrp: number;
  image: string;
  unit: string;
  deliveryTimeMins: number;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  description: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  itemCount: number;
}

export interface Address {
  id: string;
  label: string;
  addressLine: string;
  area: string;
  city: string;
  pincode: string;
  etaMins: number;
}

export interface ActiveOrder {
  id: string;
  trackingNumber: string;
  items: CartItem[];
  total: number;
  placedAt: string;
  etaMins: number;
  riderName: string;
  riderPhone: string;
  riderVehicle: string;
  status: "confirmed" | "packing" | "on_the_way" | "delivered";
}
