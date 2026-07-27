import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('campaigns')
export class Campaign {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 'draft' })
  status: 'draft' | 'active' | 'completed';

  @Column('date', { nullable: true })
  launchDate?: string;
}
