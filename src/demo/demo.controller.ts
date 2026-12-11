import { Controller, Get, Headers, Param, Query } from '@nestjs/common';

/** ตัวอย่างหัวข้อ 2.3: ค่าจากเส้นทางและ Query String เป็นข้อความเสมอ (ไม่ระบุเวอร์ชัน จึงอยู่ที่ /demo) */
@Controller('demo')
export class DemoController {
  @Get('types/:id')
  showTypes(
    @Param('id') id: unknown,
    @Query('page') page: unknown,
    @Headers('accept-language') lang: string,
  ) {
    return {
      id,
      idType: typeof id,
      page,
      pageType: typeof page,
      acceptLanguage: lang,
    };
  }
}
