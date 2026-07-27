import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('training_programs')
export class TrainingProgram {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  description?: string;

  @Column('date')
  scheduledDate: string;
}
