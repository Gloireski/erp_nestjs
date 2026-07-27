import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  company?: string;

  @Column({ default: 'new' })
  stage: 'new' | 'qualified' | 'proposal' | 'won' | 'lost';

  @Column('decimal', { precision: 14, scale: 2, nullable: true })
  estimatedValue?: number;

  @CreateDateColumn()
  createdAt: Date;
}
