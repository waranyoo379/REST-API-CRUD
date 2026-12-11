import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination';
import { optionalEnum, requiredKeyword } from '../common/query.util';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from './equipments.data';
import { EquipmentsService } from './equipments.service';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // GET /v1/equipments?type=&status=&page=&limit=
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const filters = {
      type: optionalEnum('type', type, EQUIPMENT_TYPES),
      status: optionalEnum('status', status, EQUIPMENT_STATUSES),
    };
    const p = parsePagination(page, limit);
    return this.equipmentsService.findAll(filters, p.page, p.limit);
  }

  // GET /v1/equipments/search?q=
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.equipmentsService.search(requiredKeyword(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
