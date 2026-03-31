import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FundsStore } from '../store/funds.store';
import { ErrorAlertComponent } from '../../../shared/components/error-alert/error-alert.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { FundCardComponent } from '../components/fund-card.component';

@Component({
  selector: 'app-funds-page',
  standalone: true,
  imports: [
    FormsModule, 
    CurrencyPipe, 
    ErrorAlertComponent, 
    LoadingSpinnerComponent, 
    FundCardComponent],
  templateUrl:'./funds-page.html'
})
export class FundsPageComponent {
  readonly store = inject(FundsStore);
  constructor() {
    if (this.store.funds().length === 0) {
      void this.store.loadFunds();
    }
  }
}