import { OrderItem } from "./OrderItem";
import { OrderStatus } from "./OrderStatus";

export interface Order {
  orderId: number;
  userId: number;
  amount: number;
  status: OrderStatus;
  paymentId?: string;
  items: OrderItem[];
}