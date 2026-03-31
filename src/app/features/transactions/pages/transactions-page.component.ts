import { CurrencyPipe, DatePipe, NgClass, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FundsStore } from '../../funds/store/funds.store';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { FundNameFormatPipe } from '../../../shared/pipes/fund-name-format.pipe';

@Component({
  selector: 'app-transactions-page',
  standalone: true,
  imports: [
    CurrencyPipe, 
    DatePipe, 
    TitleCasePipe, 
    EmptyStateComponent, 
    FundNameFormatPipe,
    NgClass
  ],
  templateUrl: './transactions-page.html'
})
export class TransactionsPageComponent {
  readonly store = inject(FundsStore);
}