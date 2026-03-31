import { Component, input, output, signal } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Fund } from '../../../core/models/fund.model';
import { NotificationMethod } from '../../../core/models/transaction.model';
import { FundNameFormatPipe } from '../../../shared/pipes/fund-name-format.pipe';

@Component({
  selector: 'app-fund-card',
  standalone: true,
  imports: [
    CurrencyPipe,
    NgClass,
    FormsModule,
    FundNameFormatPipe
  ],
  templateUrl: './fund-card.html',
})
export class FundCardComponent {
  readonly fund = input.required<Fund>();
  readonly subscribed = input(false);
  readonly canSubscribe = input(true);
  readonly selectedNotificationMethod = signal<NotificationMethod>('email');
  readonly subscribe = output<NotificationMethod>();
  readonly cancel = output<void>();

  get status(): 'active' | 'available' | 'insufficient' {
    if (this.subscribed()) return 'active';
    if (!this.canSubscribe()) return 'insufficient';
    return 'available';
  }
  onSubscribe(): void {
    this.subscribe.emit(this.selectedNotificationMethod());
  }
  async onCancel(): Promise<void> {
    const result = await Swal.fire({
      title: '¿Cancelar suscripción?',
      text: `Se cancelará la suscripción al fondo ${this.fund().name.replaceAll('_', ' ')}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'Volver',
      reverseButtons: true,
      focusCancel: true,
      confirmButtonColor: '#e72910',
      cancelButtonColor: '#1f57da'
    });
    if (result.isConfirmed) {
      this.cancel.emit();
      await Swal.fire({
         title: 'Suscripción cancelada',
         text: 'La operación fue realizada correctamente.',
         icon: 'success',
         confirmButtonText: 'Aceptar',
         confirmButtonColor: '#1f57da',
         });
      }
  }

    async onSubmit(): Promise<void> {
    const result = await Swal.fire({
      title: '¿Adquirir Suscripción?',
      text: `Se comprará la suscripción al fondo ${this.fund().name.replaceAll('_', ' ')} y será descontado el valor de su saldo.`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Sí, comprar',
      cancelButtonText: 'Volver',
      reverseButtons: true,
      focusCancel: true,
      confirmButtonColor: '#1f57da',
      cancelButtonColor: '#e72910'
      });
    if (result.isConfirmed) {
      this.onSubscribe();
      await Swal.fire({
         title: 'Suscripción Adquirida',
         text: 'La operación fue realizada correctamente.',
         icon: 'success',
         confirmButtonText: 'Aceptar',
         confirmButtonColor: '#1f57da'
       });
    }
  }
}