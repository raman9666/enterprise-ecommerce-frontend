import type { Product } from "./productTypes";

export type CartItem = {
  id: number;
  product: Product;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
  totalAmount: number;
};