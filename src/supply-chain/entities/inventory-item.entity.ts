import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('inventory_items')
export class InventoryItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  sku: string;

  @Column()
  name: string;

  @Column('int')
  quantityOnHand: number;

  // Real-time inventory tracking: reorder triggers when quantityOnHand <= reorderThreshold
  @Column('int')
  reorderThreshold: number;

  @Column('int')
  reorderQuantity: number;

  @Column({ nullable: true })
  preferredSupplierId?: string;

  @UpdateDateColumn()
  updatedAt: Date;
}
