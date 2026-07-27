import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryItem } from './entities/inventory-item.entity';
import { Supplier } from './entities/supplier.entity';
import { PurchaseOrder } from './entities/purchase-order.entity';
import { SupplyChainService } from './supply-chain.service';
import { SupplyChainController } from './supply-chain.controller';
import { ReorderScheduler } from './reorder.scheduler';

@Module({
  imports: [TypeOrmModule.forFeature([InventoryItem, Supplier, PurchaseOrder])],
  providers: [SupplyChainService, ReorderScheduler],
  controllers: [SupplyChainController],
  exports: [SupplyChainService],
})
export class SupplyChainModule {}
