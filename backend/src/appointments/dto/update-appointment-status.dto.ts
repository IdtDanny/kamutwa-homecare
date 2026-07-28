// backend/src/appointments/dto/update-appointment-status.dto.ts
import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { AppointmentStatus } from '../enums/appointment-status.enum';

export class UpdateAppointmentStatusDto {
  @IsUUID()
  @IsNotEmpty()
  appointmentId: string;

  @IsEnum(AppointmentStatus)
  @IsNotEmpty()
  status: AppointmentStatus.PENDING | AppointmentStatus.CONFIRMED | AppointmentStatus.REJECTED | AppointmentStatus.COMPLETED;
}