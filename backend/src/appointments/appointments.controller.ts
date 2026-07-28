// backend/src/appointments/appointments.controller.ts
import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentStatusDto } from './dto/update-appointment-status.dto';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { Request } from 'express';

@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
  constructor(private appointmentsService: AppointmentsService) {}

  // --- DOCTOR: Set availability ---
  @Post('availability')
  @Roles('doctor')
  async createAvailability(@Req() req: Request, @Body() createAvailabilityDto: CreateAvailabilityDto) {
    const doctorId = (req.user as any).sub;
    return this.appointmentsService.setAvailability(doctorId, createAvailabilityDto);
  }

  // --- DOCTOR: Get my availability ---
  @Get('availability/me')
  @Roles('doctor')
  async getMyAvailability(@Req() req: Request) {
    const doctorId = (req.user as any).sub;
    return this.appointmentsService.getMyAvailability(doctorId);
  }

  // --- PUBLIC (or patient): Get available slots for a specific doctor ---
  @Get('availability/:doctorId')
  async getAvailableSlots(@Param('doctorId') doctorId: string) {
    return this.appointmentsService.getAvailableSlots(doctorId);
  }

  // --- PATIENT: Book appointment ---
  @Post()
  @Roles('patient')
  async bookAppointment(@Req() req: Request, @Body() createAppointmentDto: CreateAppointmentDto) {
    const patientId = (req.user as any).sub;
    return this.appointmentsService.bookAppointment(patientId, createAppointmentDto);
  }

  // --- DOCTOR: Update appointment status (accept/reject/complete) ---
  @Put('status')
  @Roles('doctor')
  @HttpCode(HttpStatus.OK)
  async updateStatus(@Req() req: Request, @Body() updateStatusDto: UpdateAppointmentStatusDto) {
    const doctorId = (req.user as any).sub;
    return this.appointmentsService.updateStatus(doctorId, updateStatusDto);
  }

  // --- PATIENT: Cancel appointment ---
  @Delete(':appointmentId')
  @Roles('patient')
  @HttpCode(HttpStatus.OK)
  async cancelAppointment(@Req() req: Request, @Param('appointmentId') appointmentId: string) {
    const patientId = (req.user as any).sub;
    return this.appointmentsService.cancelAppointment(patientId, appointmentId);
  }

  // --- USER (patient/doctor): Get my appointments ---
  @Get('me')
  async getMyAppointments(@Req() req: Request) {
    const userId = (req.user as any).sub;
    const role = (req.user as any).role;
    return this.appointmentsService.getAppointmentsForUser(userId, role);
  }
}