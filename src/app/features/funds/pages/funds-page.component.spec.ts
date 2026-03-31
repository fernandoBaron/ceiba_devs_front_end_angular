import {createEnvironmentInjector, EnvironmentInjector, runInInjectionContext, signal} from '@angular/core';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { FundsPageComponent } from './funds-page.component';
import { FundsStore } from '../store/funds.store';
import { Fund } from '../../../core/models/fund.model';

describe('FundsPageComponent', () => {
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
  it('debe crearse correctamente', () => {
    const component = runInInjectionContext(
      injector,
      () => new FundsPageComponent()
    );
    expect(component).toBeTruthy();
  });
  it('debe llamar loadFunds cuando no hay fondos', () => {
    storeMock.funds.set([]);
    runInInjectionContext(injector, () => new FundsPageComponent());
    expect(storeMock.loadFunds).toHaveBeenCalled();
  });
  it('no debería llamar loadFunds cuando ya existen fondos', () => {
    storeMock.funds.set([
      {
        id: 1,
        name: 'FPV_BTG_PACTUAL_RECAUDADORA',
        minimumAmount: 75000,
        category: 'FPV',
      },
    ]);
    runInInjectionContext(injector, () => new FundsPageComponent());
    expect(storeMock.loadFunds).not.toHaveBeenCalled();
  });
});