import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateBookDto {
  @IsString() @IsNotEmpty() @MaxLength(200)
  title: string;

  @IsString() @IsNotEmpty() @MaxLength(120)
  author: string;

  @IsString() @IsNotEmpty() @MaxLength(60)
  category: string;

  @IsInt() @Min(0) @Max(100000)
  price: number;

  @IsInt() @Min(2400) @Max(2700)
  year: number;
}
