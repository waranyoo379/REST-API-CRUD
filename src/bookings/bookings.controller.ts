import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode, Param,
  ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination';
import { isCalendarDate, optionalString, requiredKeyword } from '../common/query.util';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // GET /v1/bookings?room=&date=&page=&limit=
  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const dateFilter = optionalString('date', date);
    if (dateFilter !== undefined && !isCalendarDate(dateFilter)) {
      throw new BadRequestException('date ต้องเป็นวันที่รูปแบบ YYYY-MM-DD ที่มีอยู่จริง');
    }
    const p = parsePagination(page, limit);
    return this.bookingsService.findAll(
      { room: optionalString('room', room), date: dateFilter },
      p.page,
      p.limit,
    );
  }

  // GET /v1/bookings/search?q=
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.bookingsService.search(requiredKeyword(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
