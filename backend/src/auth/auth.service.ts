// backend/src/auth/auth.service.ts
import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { OtpService } from '../otp/otp.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from '../users/dto/login.dto';
import { OtpVerifyDto } from '../users/dto/otp-verify.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private otpService: OtpService,
    private jwtService: JwtService,
  ) {}

  // --- Registration with OTP ---
  async register(createUserDto: CreateUserDto) {
    // 1. Create user (unverified)
    const user = await this.usersService.create(createUserDto);

    // 2. Generate OTP
    const identifier = createUserDto.email;
    await this.otpService.generateOtp(identifier);

    return {
      message: 'User registered. OTP sent to email.',
      userId: user.id,
    };
  }

  // --- Verify OTP ---
  async verifyOtp(otpVerifyDto: OtpVerifyDto) {
    const { identifier, code } = otpVerifyDto;

    // Find user by email (or phone)
    const user = await this.usersService.findByEmail(identifier);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Verify OTP
    const isValid = await this.otpService.verifyOtp(identifier, code);
    if (!isValid) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    // Mark user as verified
    await this.usersService.verifyUser(user.id);

    return { message: 'User verified successfully' };
  }

  // --- Login ---
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate tokens
    const tokens = await this.generateTokens(user.id, user.email, user.role);

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        isVerified: user.isVerified,
      },
    };
  }

  // --- Refresh token ---
  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.usersService.findById(userId);
    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Compare refresh token
    const isValid = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isValid) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Generate new tokens
    const tokens = await this.generateTokens(user.id, user.email, user.role);

    return tokens;
  }

  // --- Helper: Generate tokens ---
  private async generateTokens(userId: string, email: string, role: string) {
    const payload = { sub: userId, email, role };

    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    // Store hashed refresh token in DB
    await this.usersService.updateRefreshToken(userId, refreshToken);

    return {
      accessToken,
      refreshToken,
    };
  }

  // --- Logout ---
  async logout(userId: string) {
    await this.usersService.updateRefreshToken(userId, null);
    return { message: 'Logged out successfully' };
  }
}