import { Injector, runInInjectionContext } from '@angular/core';
import Swal from 'sweetalert2';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FundCardComponent } from './fund-card.component';
import type { Fund } from '../../../core/models/fund.model';
import type { NotificationMethod } from '../../../core/models/transaction.model';

describe('FundCardComponent', () => {
  let component: FundCardComponent;
  let injector: Injector;
  const fondoMock: Fund = {
    id: 1,
    name: 'FONDO_TEST',
    minimumAmount: 100000,
    category: 'FPV',
  } as Fund;

  beforeEach(() => {
    vi.restoreAllMocks();
    injector = Injector.create({ providers: [] });
    component = runInInjectionContext(injector, () => new FundCardComponent());
    (component as any).fund = () => fondoMock;
    (component as any).subscribed = () => false;
    (component as any).canSubscribe = () => true;
    (component as any).selectedNotificationMethod = () =>
      'email' as NotificationMethod;
    (component as any).subscribe = {
      emit: vi.fn(),
    };
    (component as any).cancel = {
      emit: vi.fn(),
    };
  });

  it('debe retornar el estado correcto', () => {
    (component as any).subscribed = () => true;
    expect(component.status).toBe('active');
    (component as any).subscribed = () => false;
    (component as any).canSubscribe = () => false;
    expect(component.status).toBe('insufficient');
    (component as any).canSubscribe = () => true;
    expect(component.status).toBe('available');
  });

  it('debe emitir subscribe al confirmar la compra', async () => {
    vi.spyOn(Swal, 'fire')
      .mockResolvedValueOnce({ isConfirmed: true } as any)
      .mockResolvedValueOnce({} as any);
    await component.onSubmit();
    expect((component as any).subscribe.emit).toHaveBeenCalledWith('email');
    expect((component as any).subscribe.emit).toHaveBeenCalledTimes(1);
  });

  it('debe emitir cancel al confirmar la cancelación', async () => {
    vi.spyOn(Swal, 'fire')
      .mockResolvedValueOnce({ isConfirmed: true } as any)
      .mockResolvedValueOnce({} as any);
    await component.onCancel();
    expect((component as any).cancel.emit).toHaveBeenCalledTimes(1);
  });
});