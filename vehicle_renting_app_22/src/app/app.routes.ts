import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Booking } from './pages/booking/booking';
import { VehicleMaster } from './pages/vehicle-master/vehicle-master';
import { CustomerListing } from './pages/customer-listing/customer-listing';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'veiculos',
        component: VehicleMaster,
      },
      {
        path: 'reservas',
        component: Booking,
      },
      {
        path: 'clientes',
        component: CustomerListing,
      },
    ],
  },
];
