import { CommonModule, DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../interfaces/order.interface';
import { OrderStatus } from '../../enums/order.enum';

@Component({
  selector: 'app-analytics',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatTableModule,
    DecimalPipe],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics implements OnInit {
  filterForm!: FormGroup;
  dataSource = signal<Order[]>([]);
  filterValues = signal<{ year?: number; month?: number }>({});

  constructor(private http: HttpClient, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      year: [''],
      month: ['']
    });

    this.http.get<any>('mockdata.json').subscribe(res => {
      this.dataSource.set(res.data.map((order: any) => ({
        id: order.orderId,
        date: order.orderDate,
        status: order.status,
        total: order.totalAmount
      })));
    });

    this.filterForm.valueChanges.subscribe(values => this.filterValues.set(values));
  }

  // Filter completed orders by selected year & month
  filteredData = computed(() => {
    const { year, month } = this.filterValues();
    return this.dataSource().filter(order => {
      if (order.status !== OrderStatus.completed) return false;
      const orderDate = new Date(order.date);
      if (year && orderDate.getFullYear() !== +year) return false;
      if (month && orderDate.getMonth() + 1 !== +month) return false; // JS month is 0-based
      return true;
    });
  });

  // Group by day & sum revenue
  dailyRevenue = computed(() => {
    const revenueMap: Record<string, number> = {};
    this.filteredData().forEach(order => {
      const day = order.date.split('T')[0]; // YYYY-MM-DD
      revenueMap[day] = (revenueMap[day] || 0) + order.total;
    });

    return Object.entries(revenueMap)
      .map(([date, revenue]) => ({ date, revenue }))
      .sort((a, b) => b.revenue - a.revenue); // descending
  });
}
