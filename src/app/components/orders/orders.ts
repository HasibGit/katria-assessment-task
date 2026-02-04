import { Component, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../interfaces/order.interface';
import { HttpClient } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [MatTableModule, DecimalPipe],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class Orders implements OnInit {
  displayedColumns = signal([
    'id',
    'date',
    'status',
    'paymentMethod',
    'total',
  ]);

  dataSource = signal<Order[]>([]);

  constructor(private http: HttpClient) { }


  ngOnInit(): void {
    this.http
      .get<any>('mockdata.json')
      .subscribe((response) => {
        this.dataSource.set(response.data.map((order: any) => ({
          id: order.orderId,
          date: order.orderDate,
          status: order.status,
          paymentMethod: order.paymentMethod,
          total: order.totalAmount,
        }))
        )
      });
  }
}
