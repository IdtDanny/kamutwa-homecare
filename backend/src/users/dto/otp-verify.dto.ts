// backend/src/users/dto/otp-verify.dto.ts
import { IsNotEmpty, IsString } from 'class-validator';

export class OtpVerifyDto {
  @IsNotEmpty()
  @IsString()
  identifier: string; // email or phone

  @IsNotEmpty()
  @IsString()
  code: string;
}