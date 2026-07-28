// backend/src/otp/otp.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Otp } from './otp.entity';
import { randomInt } from 'crypto';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(Otp)
    private otpRepository: Repository<Otp>,
  ) {}

  async generateOtp(identifier: string): Promise<string> {
    // Generate 6-digit code
    const code = String(randomInt(100000, 999999));

    // Delete any existing unused OTPs for this identifier
    await this.otpRepository.delete({
      identifier,
      used: false,
    });

    // Set expiry to 5 minutes
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 5);

    const otp = this.otpRepository.create({
      identifier,
      code,
      expiresAt,
    });

    await this.otpRepository.save(otp);

    // In development, log the OTP
    console.log(`📱 OTP for ${identifier}: ${code}`);

    // TODO: Send via SMS/email using Africa's Talking or Twilio
    return code;
  }

  async verifyOtp(identifier: string, code: string): Promise<boolean> {
    const otp = await this.otpRepository.findOne({
      where: {
        identifier,
        code,
        used: false,
      },
      order: { createdAt: 'DESC' },
    });

    if (!otp) {
      return false;
    }

    // Check expiry
    if (otp.expiresAt < new Date()) {
      return false;
    }

    // Mark as used
    otp.used = true;
    await this.otpRepository.save(otp);

    return true;
  }
}