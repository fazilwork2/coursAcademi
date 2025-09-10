import { 
  IsNotEmpty, 
  IsPhoneNumber, 
  IsStrongPassword 
} from "class-validator";

export class LogintudentDto {
  @IsNotEmpty()
  @IsPhoneNumber('UZ')
  tel_number: string;

  @IsStrongPassword()
  password: string;
}

