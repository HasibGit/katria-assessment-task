import { Component, computed, DestroyRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../interfaces/order.interface';
import { CommonModule, DecimalPipe } from '@angular/common';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { OrderStatus, PaymentMethod } from '../../enums/order.enum';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { OrderService } from '../../services/order.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { OrderDetails } from "../order-details/order-details";

@Component({
  selector: 'app-orders',
  imports: [CommonModule, MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatCardModule,
    DecimalPipe,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSidenavModule, MatIconModule, ScrollingModule, OrderDetails],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class Orders implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('drawer') drawer!: MatDrawer;
  filterForm!: FormGroup;

  displayedColumns = signal([
    'id',
    'date',
    'status',
    'paymentMethod',
    'total',
  ]);

  dataSource = signal<Order[]>([]);
  filterValues = signal<any>({});

  pageSize = signal(5);
  pageIndex = signal(0);

  paymentMethods = PaymentMethod;
  orderStatus = OrderStatus;

  selectedOrder = signal<Order | null>(null);

  trackBy = (index: number, order: Order) => order.id;

  readonly ROW_HEIGHT = 52;
  readonly HEADER_HEIGHT = 56;
  readonly MAX_HEIGHT = 600;
  readonly PAGE_SIZE_OPTIONS = [5, 10, 25, 100, 500];

  private destroyRef = inject(DestroyRef);

  constructor(private orderService: OrderService, private fb: FormBuilder) { }


  ngOnInit(): void {
    this.initializeForm();
    this.loadOrders();
    this.subscribeToFilterValueChangeEvent();
  }

  filteredData = computed(() => {
    const { startDate, endDate, status, paymentMethod, completedOnly, search } = this.filterValues();
    return this.dataSource().filter(order => {
      const orderDate = new Date(order.date);
      if (startDate && orderDate < new Date(startDate)) return false;
      if (endDate && orderDate > new Date(endDate)) return false;
      if (status && order.status !== status) return false;
      if (paymentMethod && order.paymentMethod !== paymentMethod) return false;
      if (completedOnly && order.status !== OrderStatus.completed) return false;
      if (search && !order.id.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  });

  paginatedData = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.filteredData().slice(start, end);
  });

  onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  openDrawer(order: Order) {
    this.selectedOrder.set(order);
    this.drawer.open();
  }

  viewportHeight = computed(() => {
    const rowCount = this.paginatedData().length;

    const totalHeight =
      this.HEADER_HEIGHT +
      rowCount * this.ROW_HEIGHT;

    return Math.min(totalHeight, this.MAX_HEIGHT);
  });

  private initializeForm(): void {
    this.filterForm = this.fb.group({
      startDate: [''],
      endDate: [''],
      status: [''],
      paymentMethod: [''],
      completedOnly: [false],
      search: [''],
    });
  }

  private loadOrders(): void {
    this.orderService.getOrders().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(orders => {
      this.dataSource.set(orders);
    });
  }

  private subscribeToFilterValueChangeEvent(): void {
    this.filterForm.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(values => this.filterValues.set(values));
  }
}
