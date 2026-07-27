import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Benefit } from './entities/benefit.entity';
import { TrainingProgram } from './entities/training-program.entity';
import { PerformanceReview } from './entities/performance-review.entity';
import { HrService } from './hr.service';
import { HrController } from './hr.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Employee, Benefit, TrainingProgram, PerformanceReview])],
  providers: [HrService],
  controllers: [HrController],
  exports: [HrService],
})
export class HrModule {}
