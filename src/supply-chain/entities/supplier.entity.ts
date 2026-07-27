import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('suppliers')
export class Supplier {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  contactEmail?: string;

  @Column('int', { default: 7 })
  leadTimeDays: number; // used to time automated reorders
}
