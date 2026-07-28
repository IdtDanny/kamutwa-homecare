// backend/src/appointments/dto/create-appointment.dto.ts
import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID()
  @IsNotEmpty()
  doctorId: string; // which doctor to book

  @IsDateString()
  @IsNotEmpty()
  scheduledStartTime: string; // ISO format

  @IsDateString()
  @IsNotEmpty()
  scheduledEndTime: string;

  @IsString()
  @IsOptional()
  reason?: string;
}