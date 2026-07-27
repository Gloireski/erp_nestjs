import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { Benefit } from './entities/benefit.entity';
import { TrainingProgram } from './entities/training-program.entity';
import { PerformanceReview } from './entities/performance-review.entity';

export interface PerformanceReviewFilter {
  department?: string;
  minOverallScore?: number;
  periodStart?: string;
  periodEnd?: string;
}

@Injectable()
export class HrService {
  constructor(
    @InjectRepository(Employee) private readonly employees: Repository<Employee>,
    @InjectRepository(Benefit) private readonly benefits: Repository<Benefit>,
    @InjectRepository(TrainingProgram) private readonly trainings: Repository<TrainingProgram>,
    @InjectRepository(PerformanceReview) private readonly reviews: Repository<PerformanceReview>,
  ) {}

  // Employee self-service: an employee only ever sees their own record
  findByUserId(userId: string) {
    return this.employees.findOne({ where: { userId } });
  }

  listAll() {
    return this.employees.find();
  }

  benefitsForEmployee(employeeId: string) {
    return this.benefits.find({ where: { employeeId } });
  }

  listTrainingPrograms() {
    return this.trainings.find();
  }

  // User story: "As an HR manager, I want to generate employee performance
  // reports so I can conduct annual reviews."
  recordPerformanceReview(input: Omit<PerformanceReview, 'id' | 'createdAt'>) {
    const review = this.reviews.create(input);
    return this.reviews.save(review);
  }

  // Use case: "The system allows HR managers to filter employee data by
  // performance metrics and generate comprehensive reports."
  async filterPerformanceReviews(filter: PerformanceReviewFilter) {
    const qb = this.reviews
      .createQueryBuilder('review')
      .leftJoin(Employee, 'employee', 'employee.id = review.employeeId')
      .addSelect(['employee.fullName', 'employee.department']);

    if (filter.department) {
      qb.andWhere('employee.department = :department', { department: filter.department });
    }
    if (filter.minOverallScore !== undefined) {
      qb.andWhere('review.overallScore >= :minScore', { minScore: filter.minOverallScore });
    }
    if (filter.periodStart) {
      qb.andWhere('review.periodStart >= :periodStart', { periodStart: filter.periodStart });
    }
    if (filter.periodEnd) {
      qb.andWhere('review.periodEnd <= :periodEnd', { periodEnd: filter.periodEnd });
    }

    return qb.getRawAndEntities();
  }
}
