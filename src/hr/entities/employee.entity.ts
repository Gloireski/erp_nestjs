import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string; // links to User for login/self-service

  @Column()
  fullName: string;

  @Column()
  department: string;

  @Column()
  jobTitle: string;

  @Column('date')
  hireDate: string;
}
