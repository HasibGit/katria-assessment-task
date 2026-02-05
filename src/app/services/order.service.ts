import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, shareReplay, tap } from 'rxjs';
import { Order } from '../interfaces/order.interface';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly url = 'mockdata.json';
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  private loaded = false;

  orders$ = this.ordersSubject.asObservable();

  constructor(private http: HttpClient) { }

  loadOrders(): Observable<Order[]> {
    if (!this.loaded) {
      return this.http.get<any>(this.url).pipe(
        map(res =>
          res.data.map((order: any) => ({
            id: order.orderId,
            customer: order.customer,
            date: order.orderDate,
            status: order.status,
            paymentMethod: order.paymentMethod,
            items: order.items,
            total: order.totalAmount,
          }))
        ),
        tap(orders => {
          this.ordersSubject.next(orders);
          this.loaded = true;
        })
      );
    }

    return this.orders$;
  }

  getOrders(): Observable<Order[]> {
    return this.loadOrders();
  }
}
