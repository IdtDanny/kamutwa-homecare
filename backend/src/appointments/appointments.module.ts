import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entities
import { Appointment } from './entities/appointment.entity';
import { DoctorAvailability } from './entities/doctor-availability.entity';
import { User } from '../users/user.entity';

// Controller and Service
import { AppointmentsController } from './appointments.controller';
import { AppointmentsService } from './appointments.service';

// Import NotificationsModule to inject NotificationsService
import { NotificationsModule } from '../notifications/notifications.module'; // NEW

@Module({
  imports: [
    TypeOrmModule.forFeature([Appointment, DoctorAvailability, User]),
    NotificationsModule, // ← Import so the service can be injected
  ],
  controllers: [AppointmentsController],
  providers: [AppointmentsService],
  exports: [AppointmentsService],
})
export class AppointmentsModule {}