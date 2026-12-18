import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {
  Equipment,
  equipments,
  EquipmentStatus,
  EquipmentType,
} from './equipments.data.js';

const VALID_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
const VALID_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  private validatePayload(
    input: Partial<Omit<Equipment, 'id'>>,
    isCreate: boolean,
  ) {
    if (isCreate || input.name !== undefined) {
      if (typeof input.name !== 'string' || input.name.length < 1 || input.name.length > 120) {
        throw new BadRequestException('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
      }
    }
    if (isCreate || input.type !== undefined) {
      if (!input.type || !VALID_TYPES.includes(input.type)) {
        throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
      }
    }
    if (isCreate || input.status !== undefined) {
      if (!input.status || !VALID_STATUSES.includes(input.status)) {
        throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
      }
    }
    if (isCreate || input.pricePerDay !== undefined) {
      if (
        typeof input.pricePerDay !== 'number' ||
        !Number.isInteger(input.pricePerDay) ||
        input.pricePerDay < 0 ||
        input.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
      }
    }
    if (isCreate || input.year !== undefined) {
      if (
        typeof input.year !== 'number' ||
        !Number.isInteger(input.year) ||
        input.year < 2550 ||
        input.year > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
      }
    }
  }

  findAll(
    type: string | undefined,
    status: string | undefined,
    page: number,
    limit: number,
  ) {
    if (type !== undefined && !VALID_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
    }
    if (status !== undefined && !VALID_STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
    }

    const filtered = this.items.filter((item) => {
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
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
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((e) => e.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    this.validatePayload(input, true);
    const item: Equipment = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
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