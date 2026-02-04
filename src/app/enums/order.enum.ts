export enum OrderStatus {
  pending = 'PENDING',
  completed = 'COMPLETED',
  cancelled = 'CANCELLED',
  refunded = 'REFUNDED',
}

export enum PaymentMethod {
  card = 'CARD',
  online = 'ONLINE',
  cash = 'CASH'
}