import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../interfaces/order.interface';
import { OrderStatus } from '../../enums/order.enum';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { OrderService } from '../../services/order.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-analytics',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    DecimalPipe, MatDatepickerModule, MatNativeDateModule, ScrollingModule],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics implements OnInit {
  filterForm!: FormGroup;
  dataSource = signal<Order[]>([]);
  filterValues = signal<{ year?: number; month?: number }>({});
  displayedColumns = ['date', 'revenue'];
  months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
  ];

  trackBy = (index: number, revenue: { date: string; revenue: number; }) => revenue.date;

  private destroyRef = inject(DestroyRef);

  constructor(private orderService: OrderService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      year: [''],
      month: ['']
    });

    this.orderService.getOrders().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(orders => {
      this.dataSource.set(orders);
    })

    this.filterForm.valueChanges.subscribe(values => this.filterValues.set(values));
  }

  onYearSelected(event: Date, picker: MatDatepicker<Date>) {
    this.filterForm.get('year')?.setValue(event.getFullYear());
    picker.close();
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

  totalRevenue = computed(() => {
    return this.dailyRevenue().reduce((sum, row) => sum + row.revenue, 0);
  });
}
