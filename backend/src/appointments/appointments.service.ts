import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { DoctorAvailability } from './entities/doctor-availability.entity';
import { User } from '../users/user.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentStatusDto } from './dto/update-appointment-status.dto';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { NotificationsService } from '../notifications/notifications.service'; // NEW

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
    @InjectRepository(DoctorAvailability)
    private availabilityRepository: Repository<DoctorAvailability>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private notificationsService: NotificationsService, // NEW
  ) {}

  // --- DOCTOR: Set availability ---
  async setAvailability(doctorId: string, createAvailabilityDto: CreateAvailabilityDto): Promise<DoctorAvailability> {
    const doctor = await this.userRepository.findOne({ where: { id: doctorId } });
    if (!doctor) throw new NotFoundException('Doctor not found');

    const start = new Date(createAvailabilityDto.startTime);
    const end = new Date(createAvailabilityDto.endTime);
    if (start >= end) throw new BadRequestException('Start time must be before end time');

    const availability = this.availabilityRepository.create({
      doctor,
      startTime: start,
      endTime: end,
      isAvailable: createAvailabilityDto.isAvailable ?? true,
    });

    return this.availabilityRepository.save(availability);
  }

  // --- DOCTOR: Get their availability ---
  async getMyAvailability(doctorId: string): Promise<DoctorAvailability[]> {
    return this.availabilityRepository.find({
      where: { doctor: { id: doctorId }, isAvailable: true },
      order: { startTime: 'ASC' },
    });
  }

  // --- PATIENT: Book an appointment ---
  async bookAppointment(patientId: string, createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    const patient = await this.userRepository.findOne({ where: { id: patientId } });
    if (!patient) throw new NotFoundException('Patient not found');

    const doctor = await this.userRepository.findOne({ where: { id: createAppointmentDto.doctorId } });
    if (!doctor) throw new NotFoundException('Doctor not found');

    const start = new Date(createAppointmentDto.scheduledStartTime);
    const end = new Date(createAppointmentDto.scheduledEndTime);
    if (start >= end) throw new BadRequestException('Start time must be before end time');

    // Check if doctor has availability for this slot
    const availableSlot = await this.availabilityRepository.findOne({
      where: {
        doctor: { id: doctor.id },
        startTime: start,
        endTime: end,
        isAvailable: true,
      },
    });
    if (!availableSlot) {
      throw new BadRequestException('Doctor is not available at this time. Please check their availability.');
    }

    // Check for overlapping appointments
    const overlapping = await this.appointmentRepository.findOne({
      where: {
        doctor: { id: doctor.id },
        scheduledStartTime: start,
        status: Not(AppointmentStatus.CANCELLED),
      },
    });
    if (overlapping) {
      throw new BadRequestException('This time slot is already booked.');
    }

    const appointment = this.appointmentRepository.create({
      patient,
      doctor,
      scheduledStartTime: start,
      scheduledEndTime: end,
      status: AppointmentStatus.PENDING,
      reason: createAppointmentDto.reason,
    });

    const savedAppointment = await this.appointmentRepository.save(appointment);

    // 🔔 Notify doctor of new booking
    await this.notificationsService.sendPush(
      doctor.id,
      'New Appointment Request',
      `${patient.firstName} ${patient.lastName} has booked a slot at ${start.toLocaleTimeString()}`,
      { appointmentId: savedAppointment.id }
    );
    await this.notificationsService.sendInApp(
      doctor.id,
      'New Booking',
      `${patient.firstName} ${patient.lastName} requested a consultation.`,
      { appointmentId: savedAppointment.id }
    );

    return savedAppointment;
  }

  // --- DOCTOR: Accept/Reject/Complete appointment ---
  async updateStatus(doctorId: string, updateDto: UpdateAppointmentStatusDto): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findOne({
      where: { id: updateDto.appointmentId },
      relations: { doctor: true, patient: true },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');

    if (appointment.doctor.id !== doctorId) {
      throw new ForbiddenException('You are not authorized to update this appointment');
    }

    appointment.status = updateDto.status;
    const updated = await this.appointmentRepository.save(appointment);

    // 🔔 Notify patient of status change
    const statusMessage = updateDto.status === AppointmentStatus.CONFIRMED
      ? 'confirmed'
      : updateDto.status === AppointmentStatus.REJECTED
      ? 'rejected'
      : 'updated';

    await this.notificationsService.sendPush(
      updated.patient.id,
      'Appointment Update',
      `Your appointment has been ${statusMessage} by Dr. ${updated.doctor.lastName}`,
      { appointmentId: updated.id, status: updated.status }
    );
    await this.notificationsService.sendInApp(
      updated.patient.id,
      'Appointment Update',
      `Your appointment is ${statusMessage}.`,
      { appointmentId: updated.id, status: updated.status }
    );

    return updated;
  }

  // --- PATIENT: Cancel appointment ---
  async cancelAppointment(patientId: string, appointmentId: string): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findOne({
      where: { id: appointmentId },
      relations: { patient: true },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');

    if (appointment.patient.id !== patientId) {
      throw new ForbiddenException('You are not authorized to cancel this appointment');
    }

    if (appointment.status === AppointmentStatus.COMPLETED) {
      throw new BadRequestException('Cannot cancel a completed appointment');
    }

    appointment.status = AppointmentStatus.CANCELLED;
    return this.appointmentRepository.save(appointment);
  }

  // --- GET: Appointments for a specific user ---
  async getAppointmentsForUser(userId: string, role: string): Promise<Appointment[]> {
    if (role === 'patient') {
      return this.appointmentRepository.find({
        where: { patient: { id: userId } },
        order: { scheduledStartTime: 'DESC' },
      });
    } else if (role === 'doctor') {
      return this.appointmentRepository.find({
        where: { doctor: { id: userId } },
        order: { scheduledStartTime: 'DESC' },
      });
    } else {
      return this.appointmentRepository.find({ order: { scheduledStartTime: 'DESC' } });
    }
  }

  // --- GET: Available slots for a doctor ---
  async getAvailableSlots(doctorId: string): Promise<DoctorAvailability[]> {
    return this.availabilityRepository.find({
      where: { doctor: { id: doctorId }, isAvailable: true },
      order: { startTime: 'ASC' },
    });
  }
}