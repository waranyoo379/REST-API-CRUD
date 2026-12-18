import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings, MeetingRoom } from './bookings.data.js';

const VALID_ROOMS: MeetingRoom[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(dateStr: string): boolean {
  if (!DATE_REGEX.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  private validatePayload(
    input: Partial<Omit<Booking, 'id'>>,
    isCreate: boolean,
  ) {
    if (isCreate || input.room !== undefined) {
      if (!input.room || !VALID_ROOMS.includes(input.room)) {
        throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
      }
    }
    if (isCreate || input.bookedBy !== undefined) {
      if (
        typeof input.bookedBy !== 'string' ||
        input.bookedBy.length < 1 ||
        input.bookedBy.length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องเป็นข้อความยาว 1 ถึง 80 อักขระ');
      }
    }
    if (isCreate || input.date !== undefined) {
      if (typeof input.date !== 'string' || !isValidDateString(input.date)) {
        throw new BadRequestException('date ต้องเป็นรูปแบบ YYYY-MM-DD ที่ถูกต้อง');
      }
    }
    if (isCreate || input.startHour !== undefined) {
      if (
        typeof input.startHour !== 'number' ||
        !Number.isInteger(input.startHour) ||
        input.startHour < 8 ||
        input.startHour > 18
      ) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
      }
    }
    if (isCreate || input.hours !== undefined) {
      if (
        typeof input.hours !== 'number' ||
        !Number.isInteger(input.hours) ||
        input.hours < 1 ||
        input.hours > 4
      ) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
      }
    }
  }

  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    if (room !== undefined && !VALID_ROOMS.includes(room as MeetingRoom)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }
    if (date !== undefined && !isValidDateString(date)) {
      throw new BadRequestException('date ต้องเป็นรูปแบบ YYYY-MM-DD');
    }

    const filtered = this.items.filter((item) => {
      if (room && item.room !== room) return false;
      if (date && item.date !== date) return false;
      return true;
    });

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const item = this.items.find((b) => b.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    this.validatePayload(input, true);
    const item: Booking = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const item = this.findOne(id);
    this.validatePayload(changes, false);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}