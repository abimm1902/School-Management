import { IsEmail } from "class-validator";

export class ChangePasswordDto {
  @IsEmail()
  email!: string;


  currentPassword!: string;
  newPassword!: string;
  confirmPassword!: string;
}
