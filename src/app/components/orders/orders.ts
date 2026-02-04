import { Component, computed, OnInit, signal, ViewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../interfaces/order.interface';
import { HttpClient } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-orders',
  imports: [MatTableModule, DecimalPipe, MatPaginatorModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class Orders implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns = signal([
    'id',
    'date',
    'status',
    'paymentMethod',
    'total',
  ]);

  dataSource = signal<Order[]>([]);

  pageSize = signal(5);
  pageIndex = signal(0);

  paginatedData = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.dataSource().slice(start, end);
  });

  constructor(private http: HttpClient) { }


  ngOnInit(): void {
    this.http
      .get<any>('mockdata.json')
      .subscribe((response) => {
        this.dataSource.set(response.data.map((order: any) => ({
          id: order.orderId,
          customer: order.customer,
          date: order.orderDate,
          status: order.status,
          paymentMethod: order.paymentMethod,
          items: order.items,
          total: order.totalAmount,
        }))
        )
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
