import { BadRequestException } from '@nestjs/common';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;

export type PageMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type Paginated<T> = { data: T[]; meta: PageMeta };

/** ค่าจาก Query String เป็นข้อความเสมอ จึงต้องแปลงและตรวจขอบเขตเอง */
function toInteger(value: unknown): number {
  return typeof value === 'string' && /^\d+$/.test(value.trim())
    ? Number(value.trim())
    : NaN;
}

export function parsePagination(
  page: unknown = String(DEFAULT_PAGE),
  limit: unknown = String(DEFAULT_LIMIT),
): { page: number; limit: number } {
  const pageNumber = toInteger(page);
  const limitNumber = toInteger(limit);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  }
  if (
    !Number.isInteger(limitNumber) ||
    limitNumber < 1 ||
    limitNumber > MAX_LIMIT
  ) {
    throw new BadRequestException(
      `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
    );
  }
  return { page: pageNumber, limit: limitNumber };
}

export function paginate<T>(list: T[], page: number, limit: number): Paginated<T> {
  const start = (page - 1) * limit;
  return {
    data: list.slice(start, start + limit),
    meta: {
      page,
      limit,
      total: list.length,
      totalPages: Math.ceil(list.length / limit),
    },
  };
}
