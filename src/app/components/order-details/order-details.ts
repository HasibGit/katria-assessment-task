import { Component, EventEmitter, Input, input, Output, output } from '@angular/core';
import { Order } from '../../interfaces/order.interface';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-order-details',
  imports: [MatSidenavModule, MatIconModule, DecimalPipe],
  templateUrl: './order-details.html',
  styleUrl: './order-details.scss',
})
export class OrderDetails {
  @Input({ required: true }) order!: Order | null;
  @Output() closeDrawer = new EventEmitter<void>();
}
