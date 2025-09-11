import { 
  IsNotEmpty, 
  IsString, 
  IsPhoneNumber, 
  IsStrongPassword 
} from "class-validator";

export class CreateAdminDto {
  @IsNotEmpty()
  @IsString()
  firstname: string;

  @IsNotEmpty()
  @IsString()
  lastname: string;

  @IsNotEmpty()
  @IsPhoneNumber('UZ')
  tel_number: string;

  @IsStrongPassword()
  password: string;

  @IsString()
  cours?: string;


}

