import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { SupplyChainService } from './supply-chain.service';

@ApiTags('supply-chain')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.MANAGER)
@Controller('supply-chain')
export class SupplyChainController {
  constructor(private readonly supplyChainService: SupplyChainService) {}

  @Get('inventory')
  listInventory() {
    return this.supplyChainService.listInventory();
  }

  @Get('inventory/low-stock')
  lowStock() {
    return this.supplyChainService.findItemsNeedingReorder();
  }

  @Get('suppliers')
  listSuppliers() {
    return this.supplyChainService.listSuppliers();
  }
}
