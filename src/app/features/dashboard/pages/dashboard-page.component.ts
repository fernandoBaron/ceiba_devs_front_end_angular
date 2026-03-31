import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FundsStore } from '../../funds/store/funds.store';
import { FundNameFormatPipe } from '../../../shared/pipes/fund-name-format.pipe';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CurrencyPipe, 
    DatePipe, 
    RouterLink, 
    FundNameFormatPipe
  ],
  templateUrl: './dashboard-page.html'
})
export class DashboardPageComponent {
  readonly store = inject(FundsStore);
  readonly transactionCount = computed(() => this.store.transactions().length);
  readonly recentTransactions = computed(() => this.store.transactions().slice(0, 5));

  constructor() {
    if (this.store.funds().length === 0) {
      void this.store.loadFunds();
    }
  }
}