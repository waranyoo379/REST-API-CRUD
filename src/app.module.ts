import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { AppController } from './app.controller';
import { BookingsModule } from './bookings/bookings.module';
import { BooksModule } from './books/books.module';
import { DemoController } from './demo/demo.controller';
import { EquipmentsModule } from './equipments/equipments.module';
import { MenusModule } from './menus/menus.module';

@Module({
  imports: [BooksModule, EquipmentsModule, MenusModule, BookingsModule],
  controllers: [AppController, DemoController],
  providers: [
    {
      // ตรวจ DTO ทุกเส้นทาง: ตัดเขตข้อมูลที่ไม่ได้ประกาศ และตอบ 400 หากส่งเกิน (เช่น id)
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    },
  ],
})
export class AppModule {}
