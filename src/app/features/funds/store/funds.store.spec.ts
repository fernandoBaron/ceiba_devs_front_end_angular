import {createEnvironmentInjector, EnvironmentInjector, runInInjectionContext, Injector} from '@angular/core';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { FundsStore } from './funds.store';
import { FundsApiService } from '../../../core/services/funds-api.service';
import { Fund } from '../../../core/models/fund.model';

describe('FundsStore', () => {
  let store: FundsStore;
  let injector: EnvironmentInjector;
  let apiMock: { getFunds: ReturnType<typeof vi.fn> };

  const mockFunds: Fund[] = [
    { id: 1, name: 'FPV_BTG_PACTUAL_RECAUDADORA', minimumAmount: 75000, category: 'FPV' },
    { id: 2, name: 'DEUDA_PRIVADA', minimumAmount: 50000, category: 'FIC' },
  ];

  beforeEach(() => {
    apiMock = {
      getFunds: vi.fn(),
    };
    injector = createEnvironmentInjector(
      [
        { provide: FundsApiService, useValue: apiMock },
      ],
      Injector.NULL as any
    );
    store = runInInjectionContext(injector, () => new FundsStore());
  });
  afterEach(() => {
    injector.destroy();
  });
  it('debe cargar fondos correctamente', async () => {
    apiMock.getFunds.mockReturnValue(of(mockFunds));
    await store.loadFunds();
    expect(store.funds()).toEqual(mockFunds);
    expect(store.error()).toBeNull();
  });
  it('debe guardar error si falla la carga', async () => {
    apiMock.getFunds.mockReturnValue(
      throwError(() => new Error('API error'))
    );
    await store.loadFunds();
    expect(store.funds()).toEqual([]);
    expect(store.error()).toBe('No fue posible cargar los fondos.');
  });
  it('debe suscribir y cancelar un fondo', () => {
    const fund = mockFunds[0];
    expect(store.subscribe(fund, 'email')).toBe(true);
    expect(store.subscribedFundIds()).toContain(fund.id);
    expect(store.cancel(fund)).toBe(true);
    expect(store.subscribedFundIds()).not.toContain(fund.id);
  });
});