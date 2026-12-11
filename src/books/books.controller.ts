import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination';
import { optionalString, requiredKeyword } from '../common/query.util';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // GET /v1/books?category=&page=&limit=
  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const p = parsePagination(page, limit);
    return this.booksService.findAll(optionalString('category', category), p.page, p.limit);
  }

  // เส้นทางคงที่ต้องอยู่เหนือ :id เสมอ
  // GET /v1/books/search?q=
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.booksService.search(requiredKeyword(q)) };
  }

  // GET /v1/books/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  // POST /v1/books  -> 201
  @Post()
  create(@Body() dto: CreateBookDto) {
    return this.booksService.create(dto);
  }

  // PATCH /v1/books/:id  -> 200
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto) {
    return this.booksService.update(id, dto);
  }

  // DELETE /v1/books/:id  -> 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }
}
