export type OrderStatus =
  | "PLACED"
  | "CONFIRMED"
  | "PAYMENT_PENDING"
  | "PAID"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type Order = {
  id: number;
  orderNumber: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
};