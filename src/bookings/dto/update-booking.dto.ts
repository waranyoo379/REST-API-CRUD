import {
  IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';
import { IsCalendarDate } from '../../common/is-calendar-date.decorator';
import { ROOMS, Room } from '../bookings.data';

export class UpdateBookingDto {
  @IsOptional() @IsIn(ROOMS)
  room?: Room;

  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(80)
  bookedBy?: string;

  @IsOptional() @IsCalendarDate()
  date?: string;

  @IsOptional() @IsInt() @Min(8) @Max(18)
  startHour?: number;

  @IsOptional() @IsInt() @Min(1) @Max(4)
  hours?: number;
}
