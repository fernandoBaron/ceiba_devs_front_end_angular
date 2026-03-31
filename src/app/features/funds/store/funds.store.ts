import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { INITIAL_BALANCE } from '../../../core/constants/app.constants';
import { Fund } from '../../../core/models/fund.model';
import {NotificationMethod, Transaction} from '../../../core/models/transaction.model';
import { FundsApiService } from '../../../core/services/funds-api.service';

@Injectable({ providedIn: 'root' })
export class FundsStore {
  private readonly api = inject(FundsApiService);
  readonly balance = signal<number>(INITIAL_BALANCE);
  readonly funds = signal<Fund[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);
  readonly transactions = signal<Transaction[]>([]);
  readonly notificationMethod = signal<NotificationMethod>('email');
  readonly subscribedFundIds = signal<number[]>([]);

  readonly availableFunds = computed(() =>
    this.funds().map((fund) => ({
      ...fund,
      isSubscribed: this.subscribedFundIds().includes(fund.id),
      canSubscribe: this.balance() >= fund.minimumAmount
    }))
  );

  readonly subscribedFunds = computed(() =>
    this.funds().filter((fund) => this.subscribedFundIds().includes(fund.id))
  );

  async loadFunds(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const funds = await firstValueFrom(this.api.getFunds());
      this.funds.set(funds);
    } catch {
      this.error.set('No fue posible cargar los fondos.');
    } finally {
      this.loading.set(false);
    }
  }

  setNotificationMethod(method: NotificationMethod): void {
    this.notificationMethod.set(method);
  }

  subscribe(fund: Fund, notificationMethod: NotificationMethod): boolean {
    if (this.subscribedFundIds().includes(fund.id)) {
      this.error.set('Ese fondo ya está suscrito.');
      return false;
    }
    if (this.balance() < fund.minimumAmount) {
      this.error.set('No tienes saldo suficiente para suscribirte a este fondo.');
      return false;
    }
    this.notificationMethod.set(notificationMethod);
    this.balance.update((balance) => balance - fund.minimumAmount);
    this.subscribedFundIds.update((ids) => [...ids, fund.id]);
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      fundId: fund.id,
      fundName: fund.name,
      amount: fund.minimumAmount,
      type: 'Suscrito',
      notificationMethod,
      createdAt: new Date().toISOString()
    };
    this.transactions.update((items) => [transaction, ...items]);
    this.error.set(null);
    return true;
  }

  cancel(fund: Fund): boolean {
    if (!this.subscribedFundIds().includes(fund.id)) {
      this.error.set('Ese fondo no está activo para cancelar.');
      return false;
    }
    const lastSubscription = this.transactions().find(
      (transaction) =>
        transaction.fundId === fund.id && transaction.type === 'Suscrito'
    );
    const notificationMethod = lastSubscription?.notificationMethod ?? this.notificationMethod();
    this.balance.update((balance) => balance + fund.minimumAmount);
    this.subscribedFundIds.update((ids) => ids.filter((id) => id !== fund.id));
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      fundId: fund.id,
      fundName: fund.name,
      amount: fund.minimumAmount,
      type: 'Cancelado',
      notificationMethod,
      createdAt: new Date().toISOString()
      };
      this.transactions.update((items) => [transaction, ...items]);
      this.error.set(null);
      return true;
    }
  }