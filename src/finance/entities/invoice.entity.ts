import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  customerId: string;

  @Column('decimal', { precision: 14, scale: 2 })
  amount: number;

  @Column({ length: 3 })
  currencyCode: string;

  @Column({ default: 'draft' })
  status: 'draft' | 'sent' | 'paid' | 'overdue';

  @CreateDateColumn()
  issuedAt: Date;
}
