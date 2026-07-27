import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('currencies')
export class Currency {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 3 })
  code: string; // ISO 4217, e.g. 'USD', 'EUR'

  @Column('decimal', { precision: 12, scale: 6 })
  exchangeRateToBase: number;
}
