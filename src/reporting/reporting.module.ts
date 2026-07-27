import { Module } from '@nestjs/common';
import { ReportingService } from './reporting.service';
import { ReportingController } from './reporting.controller';
import { ReportingGateway } from './reporting.gateway';
import { FinanceModule } from '../finance/finance.module';
import { HrModule } from '../hr/hr.module';
import { SupplyChainModule } from '../supply-chain/supply-chain.module';
import { CrmModule } from '../crm/crm.module';

@Module({
  imports: [FinanceModule, HrModule, SupplyChainModule, CrmModule],
  providers: [ReportingService, ReportingGateway],
  controllers: [ReportingController],
  exports: [ReportingGateway],
})
export class ReportingModule {}
