import { IsEmail } from "class-validator";

export class SignupAdminDto {
  name!: string;
  username!: string;
  @IsEmail()
  email!: string;
  password!: string;
}
