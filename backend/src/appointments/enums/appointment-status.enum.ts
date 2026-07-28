// backend/src/appointments/enums/appointment-status.enum.ts
export enum AppointmentStatus {
  PENDING = 'pending',      // Patient booked, waiting for doctor
  CONFIRMED = 'confirmed',  // Doctor accepted
  CANCELLED = 'cancelled',  // Either party cancelled
  COMPLETED = 'completed',  // Consultation finished
  REJECTED = 'rejected',    // Doctor declined
}