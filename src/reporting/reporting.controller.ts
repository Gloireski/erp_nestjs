import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { ReportingService } from './reporting.service';

@ApiTags('reporting')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.MANAGER)
@Controller('reporting')
export class ReportingController {
  constructor(private readonly reportingService: ReportingService) {}

  @Get('standard')
  listStandardReports() {
    return this.reportingService.listStandardReports();
  }

  @Get('standard/:id')
  runStandardReport(@Param('id') id: string) {
    return this.reportingService.runStandardReport(id);
  }

  // e.g. GET /reporting/performance?department=Engineering&minScore=80
  @Get('performance')
  performanceReport(
    @Query('department') department?: string,
    @Query('minScore') minScore?: string,
    @Query('periodStart') periodStart?: string,
    @Query('periodEnd') periodEnd?: string,
  ) {
    return this.reportingService.generatePerformanceReport({
      department,
      minOverallScore: minScore ? Number(minScore) : undefined,
      periodStart,
      periodEnd,
    });
  }

  @Get('dashboard')
  dashboard() {
    return this.reportingService.dashboardSummary();
  }
}
