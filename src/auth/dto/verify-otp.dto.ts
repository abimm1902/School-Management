import { IsNumber } from "class-validator";

export class VerifyOtpDto {
  email!: string;
  username!: string;
  @IsNumber()
  otp!: number;
}
