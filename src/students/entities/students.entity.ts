import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// Represents the 'students' table in MSSQL
@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number; // Auto-incremented primary key

  @Column({ length: 100 })
  firstName: string;

  @Column({ length: 100 })
  lastName: string;

  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  @Column({ type: 'date' })
  dateOfBirth: Date;

  @Column({ type: 'varchar', length: 50 })
  course: string;

  @Column({ type: 'varchar', length: 10 })
  yearOfStudy: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0.0 })
  gpa: number;

  @Column({ type: 'bit', default: false })
  isGraduated: boolean;
}
