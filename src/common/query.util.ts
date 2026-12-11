import { BadRequestException } from '@nestjs/common';

/** ตัวกรองที่เป็นข้อความ ไม่ส่งมา (หรือส่งค่าว่าง) = ไม่กรอง */
export function optionalString(name: string, value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string') {
    throw new BadRequestException(`${name} ต้องเป็นข้อความเพียงค่าเดียว`);
  }
  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

/** ตัวกรองที่รับเฉพาะค่าในรายการ ค่านอกรายการ = 400 */
export function optionalEnum<T extends string>(
  name: string,
  value: unknown,
  allowed: readonly T[],
): T | undefined {
  const text = optionalString(name, value);
  if (text === undefined) return undefined;
  if (!(allowed as readonly string[]).includes(text)) {
    throw new BadRequestException(
      `${name} ต้องเป็นค่าใดค่าหนึ่งใน ${allowed.join(', ')}`,
    );
  }
  return text as T;
}

/** ตัวกรองที่เป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป */
export function optionalNonNegativeInt(
  name: string,
  value: unknown,
): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !/^\d+$/.test(value.trim())) {
    throw new BadRequestException(`${name} ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป`);
  }
  return Number(value.trim());
}

/** คำค้นของเส้นทาง /search ต้องมีเสมอ */
export function requiredKeyword(value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
  }
  return value.trim().toLowerCase();
}

/** วันที่รูปแบบ YYYY-MM-DD ที่มีอยู่จริงในปฏิทิน */
export function isCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}
