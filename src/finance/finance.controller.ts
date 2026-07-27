import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { FinanceService } from './finance.service';

@ApiTags('finance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.MANAGER)
@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get('invoices')
  listInvoices() {
    return this.financeService.listInvoices();
  }

  @Get('compliance-report')
  complianceReport(@Query('from') from: string, @Query('to') to: string) {
    return this.financeService.generateComplianceReport(new Date(from), new Date(to));
  }

  @Post('tax/calculate')
  calculateTax(@Body() body: { amount: number; jurisdiction: string }) {
    return this.financeService.calculateTax(body.amount, body.jurisdiction);
  }
}
