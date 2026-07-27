import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('benefits')
export class Benefit {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  employeeId: string;

  @Column()
  planName: string; // e.g. 'Health - PPO', 'Dental'

  @Column({ default: 'enrolled' })
  status: 'enrolled' | 'pending' | 'waived';
}
