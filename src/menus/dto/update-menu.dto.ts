import {
  IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';
import { MENU_CATEGORIES, MenuCategory } from '../menus.data';

export class UpdateMenuDto {
  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(120)
  name?: string;

  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(60)
  shop?: string;

  @IsOptional() @IsIn(MENU_CATEGORIES)
  category?: MenuCategory;

  @IsOptional() @IsInt() @Min(10) @Max(500)
  price?: number;

  @IsOptional() @IsInt() @Min(0) @Max(5)
  spicyLevel?: number;
}
