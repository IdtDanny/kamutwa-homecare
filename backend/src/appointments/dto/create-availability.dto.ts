// backend/src/appointments/dto/create-availability.dto.ts
import { IsDateString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateAvailabilityDto {
  @IsDateString()
  @IsNotEmpty()
  startTime: string;

  @IsDateString()
  @IsNotEmpty()
  endTime: string;

  @IsOptional()
  isAvailable?: boolean;
}