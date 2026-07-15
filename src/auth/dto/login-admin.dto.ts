import {IsEmail,IsNotEmpty,IsString,MinLength,} from 'class-validator';

export class LoginAdminDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password!: string;
}

