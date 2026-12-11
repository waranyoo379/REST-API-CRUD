import {
  IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';
import {
  EQUIPMENT_STATUSES, EQUIPMENT_TYPES, EquipmentStatus, EquipmentType,
} from '../equipments.data';

export class UpdateEquipmentDto {
  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(120)
  name?: string;

  @IsOptional() @IsIn(EQUIPMENT_TYPES)
  type?: EquipmentType;

  @IsOptional() @IsIn(EQUIPMENT_STATUSES)
  status?: EquipmentStatus;

  @IsOptional() @IsInt() @Min(0) @Max(5000)
  pricePerDay?: number;

  @IsOptional() @IsInt() @Min(2550) @Max(2569)
  year?: number;
}
