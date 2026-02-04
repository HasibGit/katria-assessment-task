import { OrderStatus, PaymentMethod } from "../enums/order.enum";

export interface Order {
  id: string;
  customer: CustomerInfo;
  date: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  items: Item[];
  total: number;
}

export interface CustomerInfo {
  id: number;
  name: string;
}

export interface Item {
  name: string;
  quantity: number;
  price: number;
}