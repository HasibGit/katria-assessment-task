import { OrderStatus, PaymentMethod } from "../enums/order.enum";

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  total: number;
}