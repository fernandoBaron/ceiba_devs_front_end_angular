export type NotificationMethod = 'email' | 'sms';
export type TransactionType = 'Suscrito' | 'Cancelado';

export interface Transaction {
  id: string;
  fundId: number;
  fundName: string;
  type: TransactionType;
  amount: number;
  notificationMethod: NotificationMethod;
  createdAt: string;
}