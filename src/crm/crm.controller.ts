import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { CrmService } from './crm.service';

@ApiTags('crm')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.MANAGER)
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('customers')
  listCustomers() {
    return this.crmService.listCustomers();
  }

  @Get('leads')
  listLeads() {
    return this.crmService.listLeads();
  }

  @Get('forecast')
  forecast() {
    return this.crmService.forecastPipeline();
  }

  @Get('campaigns')
  listCampaigns() {
    return this.crmService.listCampaigns();
  }
}
