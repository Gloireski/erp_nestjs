import { Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { FinanceService } from '../finance/finance.service';
import { HrService, PerformanceReviewFilter } from '../hr/hr.service';
import { SupplyChainService } from '../supply-chain/supply-chain.service';
import { CrmService } from '../crm/crm.service';

@Injectable()
export class ReportingService {
  constructor(
    private readonly financeService: FinanceService,
    private readonly hrService: HrService,
    private readonly supplyChainService: SupplyChainService,
    private readonly crmService: CrmService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {}

  // Standard reports: predefined, one per module, no configuration needed
  listStandardReports() {
    return [
      { id: 'finance-invoices', label: 'All invoices' },
      { id: 'hr-headcount', label: 'Employee headcount by department' },
      { id: 'hr-performance', label: 'Performance review summary' },
      { id: 'supply-chain-low-stock', label: 'Items below reorder threshold' },
      { id: 'crm-pipeline', label: 'Sales pipeline forecast' },
    ];
  }

  async runStandardReport(id: string) {
    switch (id) {
      case 'finance-invoices':
        return this.financeService.listInvoices();
      case 'hr-headcount':
        return this.hrService.listAll();
      case 'supply-chain-low-stock':
        return this.supplyChainService.findItemsNeedingReorder();
      case 'crm-pipeline':
        return this.crmService.forecastPipeline();
      default:
        return { error: `Unknown report id: ${id}` };
    }
  }

  // Use case: "The system allows HR managers to filter employee data by
  // performance metrics and generate comprehensive reports." This is the
  // custom-report path - arbitrary filters, not a fixed predefined report.
  async generatePerformanceReport(filter: PerformanceReviewFilter) {
    return this.hrService.filterPerformanceReviews(filter);
  }

  // Dashboards: real-time-ish summary across every module, cached briefly
  // (see CacheModule in app.module.ts) so a busy dashboard doesn't hammer the DB.
  async dashboardSummary() {
    const cached = await this.cache.get('dashboard-summary');
    if (cached) return cached;

    const [invoices, lowStock, pipeline] = await Promise.all([
      this.financeService.listInvoices(),
      this.supplyChainService.findItemsNeedingReorder(),
      this.crmService.forecastPipeline(),
    ]);

    const summary = {
      openInvoices: invoices.filter((i) => i.status !== 'paid').length,
      itemsNeedingReorder: lowStock.length,
      weightedPipelineValue: pipeline.weightedPipelineValue,
      generatedAt: new Date().toISOString(),
    };

    await this.cache.set('dashboard-summary', summary, 30_000);
    return summary;
  }
}
