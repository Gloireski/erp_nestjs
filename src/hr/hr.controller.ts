import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { HrService } from './hr.service';

@ApiTags('hr')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('hr')
export class HrController {
  constructor(private readonly hrService: HrService) {}

  // Any authenticated employee can hit this - it's scoped to their own record
  @Get('me')
  myProfile(@CurrentUser() user: any) {
    return this.hrService.findByUserId(user.id);
  }

  @Get('me/benefits')
  async myBenefits(@CurrentUser() user: any) {
    const employee = await this.hrService.findByUserId(user.id);
    return employee ? this.hrService.benefitsForEmployee(employee.id) : [];
  }

  @Get('training-programs')
  trainingPrograms() {
    return this.hrService.listTrainingPrograms();
  }

  // Manager/Admin-only: department-wide roster
  @Roles(Role.ADMIN, Role.MANAGER)
  @Get('employees')
  listEmployees() {
    return this.hrService.listAll();
  }

  // User story: HR manager records an annual/periodic performance review
  @Roles(Role.ADMIN, Role.MANAGER)
  @Post('performance-reviews')
  recordReview(@Body() body: any, @CurrentUser() user: any) {
    return this.hrService.recordPerformanceReview({ ...body, reviewerId: user.id });
  }

  // Use case: filter employee data by performance metrics for reporting
  @Roles(Role.ADMIN, Role.MANAGER)
  @Get('performance-reviews')
  filterReviews(
    @Query('department') department?: string,
    @Query('minScore') minScore?: string,
    @Query('periodStart') periodStart?: string,
    @Query('periodEnd') periodEnd?: string,
  ) {
    return this.hrService.filterPerformanceReviews({
      department,
      minOverallScore: minScore ? Number(minScore) : undefined,
      periodStart,
      periodEnd,
    });
  }
}
