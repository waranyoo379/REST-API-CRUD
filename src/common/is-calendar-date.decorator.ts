import {
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { isCalendarDate } from './query.util';

@ValidatorConstraint({ name: 'isCalendarDate', async: false })
export class IsCalendarDateConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    return isCalendarDate(value);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} ต้องเป็นวันที่รูปแบบ YYYY-MM-DD ที่มีอยู่จริง`;
  }
}

export const IsCalendarDate = () => Validate(IsCalendarDateConstraint);
