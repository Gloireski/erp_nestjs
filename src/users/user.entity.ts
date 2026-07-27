import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from '../common/enums/role.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  // Never store plaintext passwords - always bcrypt-hashed (see AuthService)
  @Column()
  passwordHash: string;

  @Column({ type: 'enum', enum: Role, array: true, default: [Role.EMPLOYEE] })
  roles: Role[];

  @Column({ nullable: true })
  department?: string;

  // Security: TOTP secret for MFA, set once the user enrolls. Encrypt this
  // column at rest in production (e.g. pgcrypto or a TypeORM value transformer).
  @Column({ nullable: true, select: false })
  mfaSecret?: string;

  @Column({ default: false })
  mfaEnabled: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
