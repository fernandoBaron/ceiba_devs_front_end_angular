import {createEnvironmentInjector, EnvironmentInjector, runInInjectionContext, signal} from '@angular/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TransactionsPageComponent } from './transactions-page.component';
import { FundsStore } from '../../funds/store/funds.store';
import { Fund } from '../../../core/models/fund.model';

describe('TransactionsPageComponent', () => {
  let injector: EnvironmentInjector;
  let parentInjector: EnvironmentInjector;

  const storeMock = {
    balance: signal(500000),
    funds: signal<Fund[]>([]),
    loading: signal(false),
    error: signal<string | null>(null),
    transactions: signal([]),
    notificationMethod: signal<'email' | 'sms'>('email'),
    subscribedFundIds: signal<number[]>([]),
    availableFunds: signal([]),
    subscribedFunds: signal([]),
    loadFunds: vi.fn(),
    subscribe: vi.fn(),
    cancel: vi.fn(),
    setNotificationMethod: vi.fn(),
  };

  beforeEach(() => {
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
      () => new TransactionsPageComponent()
    );
    expect(component).toBeTruthy();
  });
  it('debe inyectar el store correctamente', () => {
    const component = runInInjectionContext(
      injector,
      () => new TransactionsPageComponent()
    );
    expect(component.store).toBe(storeMock);
  });
});