import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from './entities/invoice.entity';
import { Currency } from './entities/currency.entity';
import { TaxRate } from './entities/tax-rate.entity';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(Invoice) private readonly invoices: Repository<Invoice>,
    @InjectRepository(Currency) private readonly currencies: Repository<Currency>,
    @InjectRepository(TaxRate) private readonly taxRates: Repository<TaxRate>,
  ) {}

  listInvoices() {
    return this.invoices.find();
  }

  // Multi-currency support: converts an amount into the base currency
  async convertToBase(amount: number, currencyCode: string) {
    const currency = await this.currencies.findOne({ where: { code: currencyCode } });
    if (!currency) throw new NotFoundException(`Unknown currency ${currencyCode}`);
    return amount * currency.exchangeRateToBase;
  }

  // Tax calculation for a given jurisdiction
  async calculateTax(amount: number, jurisdiction: string) {
    const taxRate = await this.taxRates.findOne({ where: { jurisdiction } });
    if (!taxRate) throw new NotFoundException(`No tax rate for ${jurisdiction}`);
    return amount * Number(taxRate.rate);
  }

  // Financial compliance reporting: skeleton for an auditable export
  async generateComplianceReport(fromDate: Date, toDate: Date) {
    const invoices = await this.invoices
      .createQueryBuilder('invoice')
      .where('invoice.issuedAt BETWEEN :from AND :to', { from: fromDate, to: toDate })
      .getMany();

    return {
      period: { from: fromDate, to: toDate },
      totalInvoiced: invoices.reduce((sum, i) => sum + Number(i.amount), 0),
      invoiceCount: invoices.length,
      // TODO: expand with jurisdiction breakdown, tax totals, audit trail
    };
  }
}
