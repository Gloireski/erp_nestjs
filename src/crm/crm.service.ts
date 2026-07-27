import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { Lead } from './entities/lead.entity';
import { Campaign } from './entities/campaign.entity';

@Injectable()
export class CrmService {
  constructor(
    @InjectRepository(Customer) private readonly customers: Repository<Customer>,
    @InjectRepository(Lead) private readonly leads: Repository<Lead>,
    @InjectRepository(Campaign) private readonly campaigns: Repository<Campaign>,
  ) {}

  listCustomers() {
    return this.customers.find();
  }

  listLeads() {
    return this.leads.find();
  }

  // Sales forecasting: naive pipeline-value estimate, weighted by stage.
  // Swap in a real model later; the shape of the endpoint stays the same.
  async forecastPipeline() {
    const stageWeights: Record<string, number> = {
      new: 0.1,
      qualified: 0.3,
      proposal: 0.6,
      won: 1,
      lost: 0,
    };

    const leads = await this.leads.find();
    const weightedTotal = leads.reduce(
      (sum, lead) => sum + Number(lead.estimatedValue ?? 0) * (stageWeights[lead.stage] ?? 0),
      0,
    );

    return { weightedPipelineValue: weightedTotal, leadCount: leads.length };
  }

  listCampaigns() {
    return this.campaigns.find();
  }
}
