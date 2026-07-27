import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { CacheModule } from '@nestjs/cache-manager';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { FinanceModule } from './finance/finance.module';
import { HrModule } from './hr/hr.module';
import { SupplyChainModule } from './supply-chain/supply-chain.module';
import { CrmModule } from './crm/crm.module';
import { ReportingModule } from './reporting/reporting.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    // Performance: connection-pooled Postgres via TypeORM
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,
      port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== 'production', // use migrations in prod
    }),

    // Performance: shared cache for read-heavy endpoints (reports, dashboards)
    CacheModule.register({ isGlobal: true, ttl: 30 }),

    // Performance: enables cron-based batch jobs (e.g. automated reordering)
    ScheduleModule.forRoot(),

    AuthModule,
    UsersModule,
    FinanceModule,
    HrModule,
    SupplyChainModule,
    CrmModule,
    ReportingModule,
  ],
})
export class AppModule {}
