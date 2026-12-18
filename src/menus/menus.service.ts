import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { MenuCategory, MenuItem, menus } from './menus.data.js';

const VALID_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

@Injectable()
export class MenusService {
  private items: MenuItem[] = [...menus];
  private nextId = 11;

  private validatePayload(
    input: Partial<Omit<MenuItem, 'id'>>,
    isCreate: boolean,
  ) {
    if (isCreate || input.name !== undefined) {
      if (typeof input.name !== 'string' || input.name.length < 1 || input.name.length > 120) {
        throw new BadRequestException('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
      }
    }
    if (isCreate || input.shop !== undefined) {
      if (typeof input.shop !== 'string' || input.shop.length < 1 || input.shop.length > 60) {
        throw new BadRequestException('shop ต้องเป็นข้อความยาว 1 ถึง 60 อักขระ');
      }
    }
    if (isCreate || input.category !== undefined) {
      if (!input.category || !VALID_CATEGORIES.includes(input.category)) {
        throw new BadRequestException('category ต้องเป็น rice, noodle, drink หรือ dessert');
      }
    }
    if (isCreate || input.price !== undefined) {
      if (
        typeof input.price !== 'number' ||
        !Number.isInteger(input.price) ||
        input.price < 10 ||
        input.price > 500
      ) {
        throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
      }
    }
    if (isCreate || input.spicyLevel !== undefined) {
      if (
        typeof input.spicyLevel !== 'number' ||
        !Number.isInteger(input.spicyLevel) ||
        input.spicyLevel < 0 ||
        input.spicyLevel > 5
      ) {
        throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
      }
    }
  }

  findAll(
    shop: string | undefined,
    maxPriceRaw: string | undefined,
    page: number,
    limit: number,
  ) {
    let maxPrice: number | undefined;
    if (maxPriceRaw !== undefined) {
      const parsed = Number(maxPriceRaw);
      if (!Number.isInteger(parsed) || parsed < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
      maxPrice = parsed;
    }

    const filtered = this.items.filter((item) => {
      if (shop && item.shop !== shop) return false;
      if (maxPrice !== undefined && item.price > maxPrice) return false;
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
    return this.items.filter((item) => {
      const text = `${item.name} ${item.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): MenuItem {
    const item = this.items.find((m) => m.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<MenuItem, 'id'>): MenuItem {
    this.validatePayload(input, true);
    const item: MenuItem = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<MenuItem, 'id'>>): MenuItem {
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