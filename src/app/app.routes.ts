import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard-page.component').then((m) => m.DashboardPageComponent)
  },
  {
    path: 'funds',
    loadComponent: () =>
      import('./features/funds/pages/funds-page.component').then((m) => m.FundsPageComponent)
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/pages/transactions-page.component').then((m) => m.TransactionsPageComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];