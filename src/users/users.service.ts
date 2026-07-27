import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  async create(email: string, password: string, roles: Role[] = [Role.EMPLOYEE]) {
    const existing = await this.usersRepo.findOne({ where: { email } });
    if (existing) throw new ConflictException('Email already registered');

    const passwordHash = await bcrypt.hash(password, 12);
    const user = this.usersRepo.create({ email, passwordHash, roles });
    return this.usersRepo.save(user);
  }

  findByEmail(email: string) {
    // select passwordHash explicitly since it's excluded by default via @Column({ select: false }) on mfaSecret
    return this.usersRepo.findOne({ where: { email } });
  }

  findById(id: string) {
    return this.usersRepo.findOne({ where: { id } });
  }

  async setMfaSecret(userId: string, secret: string) {
    await this.usersRepo.update(userId, { mfaSecret: secret });
  }

  async enableMfa(userId: string) {
    await this.usersRepo.update(userId, { mfaEnabled: true });
  }
}
