import { IsString, IsUUID, IsNotEmpty, IsDateString, IsNumberString } from 'class-validator';

export class CourseCreateDto {
  @IsString()
  @IsNotEmpty()
  timeOnday: string;

  @IsNumberString()
  @IsNotEmpty()
  cost: string;

  @IsString()
  @IsNotEmpty()
  timeOnWeek: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsDateString()
  @IsNotEmpty()
  timeToStart: string;

  @IsDateString()
  @IsNotEmpty()
  timeToEnd: string;
}
