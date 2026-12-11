import { Injectable } from '@nestjs/common';
import { InMemoryService } from '../common/in-memory.service';
import { Paginated, paginate } from '../common/pagination';
import {
  Equipment, EquipmentStatus, EquipmentType, equipments,
} from './equipments.data';

@Injectable()
export class EquipmentsService extends InMemoryService<Equipment> {
  constructor() {
    super(equipments, 'อุปกรณ์');
  }

  findAll(
    filters: { type?: EquipmentType; status?: EquipmentStatus },
    page: number,
    limit: number,
  ): Paginated<Equipment> {
    const filtered = this.items.filter(
      (e) =>
        (!filters.type || e.type === filters.type) &&
        (!filters.status || e.status === filters.status),
    );
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Equipment[] {
    return this.items.filter((e) => e.name.toLowerCase().includes(keyword));
  }
}
