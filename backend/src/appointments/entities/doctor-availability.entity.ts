// backend/src/appointments/entities/doctor-availability.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/user.entity';

@Entity('doctor_availability')
export class DoctorAvailability {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true }) // eager: loads doctor info automatically
  doctor: User;

  @Column()
  startTime: Date; // when the slot begins

  @Column()
  endTime: Date;   // when the slot ends

  @Column({ default: true })
  isAvailable: boolean; // doctor can mark as unavailable manually

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}