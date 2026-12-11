import {
  IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';

/** PATCH: ส่งมาเฉพาะเขตข้อมูลที่ต้องการแก้ จึงเป็น optional ทุกตัว */
export class UpdateBookDto {
  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(200)
  title?: string;

  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(120)
  author?: string;

  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(60)
  category?: string;

  @IsOptional() @IsInt() @Min(0) @Max(100000)
  price?: number;

  @IsOptional() @IsInt() @Min(2400) @Max(2700)
  year?: number;
}
