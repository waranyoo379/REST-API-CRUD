import { IsIn, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';
import {
  EQUIPMENT_STATUSES, EQUIPMENT_TYPES, EquipmentStatus, EquipmentType,
} from '../equipments.data';

export class CreateEquipmentDto {
  @IsString() @IsNotEmpty() @MaxLength(120)
  name: string;

  @IsIn(EQUIPMENT_TYPES)
  type: EquipmentType;

  @IsIn(EQUIPMENT_STATUSES)
  status: EquipmentStatus;

  @IsInt() @Min(0) @Max(5000)
  pricePerDay: number;

  @IsInt() @Min(2550) @Max(2569)
  year: number;
}
