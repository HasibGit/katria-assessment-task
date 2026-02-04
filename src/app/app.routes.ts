import { Routes } from '@angular/router';
import { Orders } from './components/orders/orders';
import { Analytics } from './components/analytics/analytics';

export const routes: Routes = [
  {
    path: '',
    component: Orders
  },
  {
    path: 'analytics',
    component: Analytics
  },
  {
    path: '**',
    redirectTo: ''
  }
];
