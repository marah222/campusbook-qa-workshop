export interface Reservation {
  id: string; userId: string; roomId: string; startTime: number; endTime: number;
  people: number; status: 'CONFIRMED' | 'CANCELLED'; createdAt: number;
}
export interface ExtensionRecord {
  id: number; reservationId: string; userId: string; previousEndTime: number;
  newEndTime: number; extendedAt: number;
}
export type ExtensionErrorCode = 'RESERVATION_NOT_FOUND' | 'NOT_RESERVATION_OWNER' |
  'INVALID_RESERVATION_STATUS' | 'RESERVATION_EXPIRED' | 'INVALID_EXTENSION_TIME' |
  'MAX_DURATION_EXCEEDED' | 'OUTSIDE_OPERATING_HOURS' | 'RESERVATION_CONFLICT' | 'PERSISTENCE_ERROR';
export class ExtensionError extends Error {
  readonly code: ExtensionErrorCode;
  constructor(code: ExtensionErrorCode) { super(code); this.code = code; this.name = 'ExtensionError'; }
}
