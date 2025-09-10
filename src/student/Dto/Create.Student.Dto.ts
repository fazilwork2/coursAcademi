import { IsString, IsUUID, IsOptional, IsBoolean, IsNumber, IsDate } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  firstname: string;

  @IsString()
  lastname: string;

  @IsString()
  tel_number: string;

  @IsString()
  parants_firstname: string;

  @IsString()
  parants_lastname: string;

  @IsString()
  parants_number: string;

  @IsOptional()
  @IsString()
  photo?: string;

  @IsOptional()
  @IsDate()
  paidtimeEnd?: Date; 

  @IsOptional()
  @IsString()
  paidtime?: string;

  @IsString()
  password: string;
}
