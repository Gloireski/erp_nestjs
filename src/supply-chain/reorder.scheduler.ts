import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { SupplyChainService } from './supply-chain.service';

@Injectable()
export class ReorderScheduler {
  constructor(private readonly supplyChainService: SupplyChainService) {}

  // Performance/scalability note: this runs as a scheduled batch job rather
  // than on every inventory write, so it scales independently of request load.
  @Cron(CronExpression.EVERY_HOUR)
  async handleAutomatedReordering() {
    await this.supplyChainService.runAutomatedReordering();
  }
}
