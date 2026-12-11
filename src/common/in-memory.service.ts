import { BadRequestException, NotFoundException } from '@nestjs/common';

/**
 * Service พื้นฐานที่เก็บข้อมูลไว้ในหน่วยความจำ (ยังไม่ต่อฐานข้อมูล)
 * ข้อมูลกลับเป็นชุดเดิมทุกครั้งที่สั่งโปรแกรมทำงานใหม่
 */
export abstract class InMemoryService<T extends { id: number }> {
  protected items: T[];
  protected nextId: number;

  protected constructor(
    seed: readonly T[],
    private readonly label: string,
  ) {
    this.items = seed.map((item) => ({ ...item }));
    this.nextId = Math.max(0, ...seed.map((item) => item.id)) + 1;
  }

  findOne(id: number): T {
    const item = this.items.find((i) => i.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบ${this.label}รหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<T, 'id'>): T {
    const item = { ...this.onlyDefined(input), id: this.nextId++ } as T;
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<T, 'id'>>): T {
    const item = this.findOne(id);
    const defined = this.onlyDefined(changes);
    if (Object.keys(defined).length === 0) {
      throw new BadRequestException('ต้องส่งเขตข้อมูลที่ต้องการแก้อย่างน้อยหนึ่งรายการ');
    }
    Object.assign(item, defined);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }

  /** ตัดเขตข้อมูลที่เป็น undefined ออก เพื่อไม่ให้ PATCH ล้างค่าเดิมโดยไม่ตั้งใจ */
  private onlyDefined<V extends object>(input: V): V {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) {
      throw new BadRequestException('Body ต้องเป็นอ็อบเจกต์ JSON');
    }
    return Object.fromEntries(
      Object.entries(input).filter(([, v]) => v !== undefined),
    ) as V;
  }
}
