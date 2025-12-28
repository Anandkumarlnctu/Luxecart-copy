import { OrderItemRequest } from "./OrderItemRequest";

export interface OrderRequest {
  userId: number;
  items: OrderItemRequest[];
}