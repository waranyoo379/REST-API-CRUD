import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination';
import {
  optionalNonNegativeInt, optionalString, requiredKeyword,
} from '../common/query.util';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { MenusService } from './menus.service';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // GET /v1/menus?shop=&maxPrice=&page=&limit=
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const filters = {
      shop: optionalString('shop', shop),
      maxPrice: optionalNonNegativeInt('maxPrice', maxPrice),
    };
    const p = parsePagination(page, limit);
    return this.menusService.findAll(filters, p.page, p.limit);
  }

  // GET /v1/menus/search?q=
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.menusService.search(requiredKeyword(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
