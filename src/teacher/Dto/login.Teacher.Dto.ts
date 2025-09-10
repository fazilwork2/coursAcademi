import { 
  IsNotEmpty, 
  IsString, 
  IsPhoneNumber, 
  IsStrongPassword 
} from "class-validator";

export class LoginTeacherDto {
  @IsNotEmpty()
  @IsPhoneNumber('UZ')
  tel_number: string;

  @IsStrongPassword()
  password: string;
}

