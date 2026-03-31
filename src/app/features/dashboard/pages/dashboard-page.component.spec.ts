import {createEnvironmentInjector, EnvironmentInjector, runInInjectionContext, signal} from '@angular/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DashboardPageComponent } from './dashboard-page.component';
import { FundsStore } from '../../funds/store/funds.store';
import { Fund } from '../../../core/models/fund.model';

describe('DashboardPageComponent', () => {
  let injector: EnvironmentInjector;
  let parentInjector: EnvironmentInjector;

  const storeMock = {
    balance: signal(500000),
    funds: signal<Fund[]>([]),
    loading: signal(false),
    error: signal<string | null>(null),
    transactions: signal<any[]>([]),
    notificationMethod: signal<'email' | 'sms'>('email'),
    subscribedFundIds: signal<number[]>([]),
    availableFunds: signal([]),
    subscribedFunds: signal([]),
    loadFunds: vi.fn().mockResolvedValue(undefined),
    subscribe: vi.fn(),
    cancel: vi.fn(),
    setNotificationMethod: vi.fn(),
  };

  beforeEach(() => {
    storeMock.funds.set([]);
    storeMock.transactions.set([]);
    storeMock.loadFunds.mockClear();
    parentInjector = createEnvironmentInjector([], null!, 'parent');
    injector = createEnvironmentInjector(
      [
        {
          provide: FundsStore,
          useValue: storeMock,
        },
      ],
      parentInjector,
      'test-injector'
    );
  });

  afterEach(() => {
    injector.destroy();
    parentInjector.destroy();
  });
  it('debe crear el componente correctamente', () => {
    const component = runInInjectionContext(
      injector,
      () => new DashboardPageComponent()
    );
    expect(component).toBeTruthy();
  });
  it('debe llamar loadFunds cuando no hay fondos', () => {
    storeMock.funds.set([]);
    runInInjectionContext(injector, () => new DashboardPageComponent());
    expect(storeMock.loadFunds).toHaveBeenCalled();
  });
  it('debe calcular transactionCount y recentTransactions correctamente', () => {
    storeMock.funds.set([
      {
        id: 1,
        name: 'FPV_BTG_PACTUAL_RECAUDADORA',
        minimumAmount: 75000,
        category: 'FPV',
      },
    ]);
    storeMock.transactions.set([
      { id: 1, type: 'Suscrito', fundName: 'Fondo 1' },
      { id: 2, type: 'Cancelado', fundName: 'Fondo 2' },
      { id: 3, type: 'Suscrito', fundName: 'Fondo 3' },
      { id: 4, type: 'Cancelado', fundName: 'Fondo 4' },
      { id: 5, type: 'Suscrito', fundName: 'Fondo 5' },
      { id: 6, type: 'Suscrito', fundName: 'Fondo 6' },
    ]);
    const component = runInInjectionContext(
      injector,
      () => new DashboardPageComponent()
    );
    expect(component.transactionCount()).toBe(6);
    expect(component.recentTransactions()).toEqual([
      { id: 1, type: 'Suscrito', fundName: 'Fondo 1' },
      { id: 2, type: 'Cancelado', fundName: 'Fondo 2' },
      { id: 3, type: 'Suscrito', fundName: 'Fondo 3' },
      { id: 4, type: 'Cancelado', fundName: 'Fondo 4' },
      { id: 5, type: 'Suscrito', fundName: 'Fondo 5' },
    ]);
  });
});