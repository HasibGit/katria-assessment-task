import { Component, EventEmitter, Output, Input, OnInit, inject, DestroyRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { OrderStatus, PaymentMethod } from '../../enums/order.enum';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-orders-filters',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule
  ],
  templateUrl: './orders-filters.html',
  styleUrls: ['./orders-filters.scss']
})
export class OrdersFilters implements OnInit {
  @Input() orderStatus = OrderStatus;
  @Input() paymentMethods = PaymentMethod;

  @Output() filtersChanged = new EventEmitter<any>();

  filterForm!: FormGroup;

  private destroyRef = inject(DestroyRef)

  constructor(private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.initializeForm();
    this.subscribeToFilterValueChangeEvent();
  }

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

  private subscribeToFilterValueChangeEvent(): void {
    this.filterForm.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(values => this.filtersChanged.emit(values));
  }
}
