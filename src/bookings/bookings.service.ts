import { ConflictException, Injectable } from '@nestjs/common';
import { InMemoryService } from '../common/in-memory.service';
import { Paginated, paginate } from '../common/pagination';
import { Booking, bookings } from './bookings.data';

@Injectable()
export class BookingsService extends InMemoryService<Booking> {
  constructor() {
    super(bookings, 'การจอง');
  }

  findAll(
    filters: { room?: string; date?: string },
    page: number,
    limit: number,
  ): Paginated<Booking> {
    const filtered = this.items.filter(
      (b) =>
        (!filters.room || b.room === filters.room) &&
        (!filters.date || b.date === filters.date),
    );
    return paginate(filtered, page, limit);
  }

  /** ค้นจากชื่อผู้จอง */
  search(keyword: string): Booking[] {
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(keyword));
  }

  override create(input: Omit<Booking, 'id'>): Booking {
    this.assertNoOverlap(input);
    return super.create(input);
  }

  override update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const current = this.findOne(id);
    const defined = Object.fromEntries(
      Object.entries(changes ?? {}).filter(([, v]) => v !== undefined),
    );
    // ตรวจห้องว่างด้วยค่าที่จะเป็นหลังแก้ (ไม่นับรายการของตัวเอง)
    this.assertNoOverlap({ ...current, ...defined }, id);
    return super.update(id, changes);
  }

  /** 409 เมื่อห้องเดียวกัน วันเดียวกัน และช่วงเวลาซ้อนกับการจองอื่น */
  private assertNoOverlap(
    b: Omit<Booking, 'id'>,
    ignoreId?: number,
  ): void {
    const start = b.startHour;
    const end = b.startHour + b.hours;
    const clash = this.items.find(
      (o) =>
        o.id !== ignoreId &&
        o.room === b.room &&
        o.date === b.date &&
        start < o.startHour + o.hours &&
        o.startHour < end,
    );
    if (clash) {
      throw new ConflictException(
        `ห้อง ${b.room} วันที่ ${b.date} ช่วง ${start}:00-${end}:00 ไม่ว่าง (ซ้อนกับการจองรหัส ${clash.id})`,
      );
    }
  }
}
