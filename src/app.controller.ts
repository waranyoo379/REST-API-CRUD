import { Controller, Get } from '@nestjs/common';

/** Controller นี้ไม่ระบุเวอร์ชัน จึงอยู่ที่ GET / ใช้เช็กว่าเซิร์ฟเวอร์ทำงานอยู่ */
@Controller()
export class AppController {
  @Get()
  index() {
    return {
      name: 'REST API',
      status: 'ok',
      note: 'ทุกเส้นทางของทรัพยากรอยู่ภายใต้ /v1 เช่น /v1/books (ไม่ใส่ /v1 จะได้ 404)',
      endpoints: {
        books: '/v1/books',
        equipments: '/v1/equipments',
        menus: '/v1/menus',
        bookings: '/v1/bookings',
      },
    };
  }
}
