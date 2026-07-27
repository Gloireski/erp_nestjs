import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tax_rates')
export class TaxRate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  jurisdiction: string; // e.g. 'FR', 'US-CA'

  @Column('decimal', { precision: 5, scale: 4 })
  rate: number; // e.g. 0.2000 for 20%
}
