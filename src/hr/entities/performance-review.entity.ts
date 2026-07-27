import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('performance_reviews')
export class PerformanceReview {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  employeeId: string;

  @Column()
  reviewerId: string; // the manager who conducted the review

  @Column('date')
  periodStart: string;

  @Column('date')
  periodEnd: string;

  // Use case: "filter employee data by performance metrics" - keep metrics
  // structured (not just a free-text score) so they're queryable.
  @Column('jsonb')
  metrics: {
    productivity: number; // 0-100
    quality: number;
    attendance: number;
    collaboration: number;
  };

  @Column('decimal', { precision: 5, scale: 2 })
  overallScore: number;

  @Column({ nullable: true, type: 'text' })
  comments?: string;

  @CreateDateColumn()
  createdAt: Date;
}
