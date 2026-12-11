import { IsIn, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';
import { IsCalendarDate } from '../../common/is-calendar-date.decorator';
import { ROOMS, Room } from '../bookings.data';

export class CreateBookingDto {
  @IsIn(ROOMS)
  room: Room;

  @IsString() @IsNotEmpty() @MaxLength(80)
  bookedBy: string;

  @IsCalendarDate()
  date: string;

  @IsInt() @Min(8) @Max(18)
  startHour: number;

  @IsInt() @Min(1) @Max(4)
  hours: number;
}
