import type { DatabaseSync } from 'node:sqlite';
import type { ReservationRepository } from '../application/ports.ts';
import type { Reservation, ExtensionRecord } from '../domain/reservation.ts';

export class SqliteReservationRepository implements ReservationRepository {
  private readonly db: DatabaseSync;
  constructor(db: DatabaseSync) { this.db = db; }
  findById(id: string): Reservation | undefined {
    return this.db.prepare('SELECT id,user_id AS userId,room_id AS roomId,start_time AS startTime,end_time AS endTime,people,status,created_at AS createdAt FROM reservations WHERE id=?').get(id) as Reservation | undefined;
  }
  hasConflict(reservation: Reservation, newEndTime: number): boolean {
    return this.db.prepare("SELECT 1 FROM reservations WHERE room_id=? AND id<>? AND status='CONFIRMED' AND start_time<? AND end_time>? LIMIT 1").get(reservation.roomId,reservation.id,newEndTime,reservation.startTime) !== undefined;
  }
  saveExtension(reservation: Reservation, newEndTime: number, now: number): ExtensionRecord {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const result = this.db.prepare('UPDATE reservations SET end_time=? WHERE id=? AND end_time=?').run(newEndTime,reservation.id,reservation.endTime);
      if (result.changes !== 1) throw new Error('Reservation changed');
      const audit = this.db.prepare('INSERT INTO reservation_extensions(reservation_id,user_id,previous_end_time,new_end_time,extended_at) VALUES(?,?,?,?,?)').run(reservation.id,reservation.userId,reservation.endTime,newEndTime,now);
      const extension = {id:Number(audit.lastInsertRowid),reservationId:reservation.id,userId:reservation.userId,previousEndTime:reservation.endTime,newEndTime,extendedAt:now};
      this.db.exec('COMMIT');
      return extension;
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }
  listExtensions(id: string): ExtensionRecord[] {
    return this.db.prepare('SELECT id,reservation_id AS reservationId,user_id AS userId,previous_end_time AS previousEndTime,new_end_time AS newEndTime,extended_at AS extendedAt FROM reservation_extensions WHERE reservation_id=? ORDER BY id').all(id) as unknown as ExtensionRecord[];
  }
}
