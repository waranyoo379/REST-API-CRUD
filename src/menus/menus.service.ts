import { Injectable } from '@nestjs/common';
import { InMemoryService } from '../common/in-memory.service';
import { Paginated, paginate } from '../common/pagination';
import { Menu, menus } from './menus.data';

@Injectable()
export class MenusService extends InMemoryService<Menu> {
  constructor() {
    super(menus, 'เมนู');
  }

  findAll(
    filters: { shop?: string; maxPrice?: number },
    page: number,
    limit: number,
  ): Paginated<Menu> {
    const shop = filters.shop?.toLowerCase();
    const filtered = this.items.filter(
      (m) =>
        (shop === undefined || m.shop.toLowerCase() === shop) &&
        (filters.maxPrice === undefined || m.price <= filters.maxPrice),
    );
    return paginate(filtered, page, limit);
  }

  /** ค้นจากชื่ออาหารและชื่อร้าน */
  search(keyword: string): Menu[] {
    return this.items.filter((m) =>
      `${m.name} ${m.shop}`.toLowerCase().includes(keyword),
    );
  }
}
