import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { authenticator } from 'otplib';
import { UsersService } from '../users/users.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  register(email: string, password: string, roles: Role[] = [Role.EMPLOYEE]) {
    return this.usersService.create(email, password, roles);
  }

  async login(email: string, password: string, mfaToken?: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Security: enforce MFA if the user has enrolled
    if (user.mfaEnabled) {
      if (!mfaToken) throw new UnauthorizedException('MFA token required');
      const valid = authenticator.check(mfaToken, user.mfaSecret ?? '');
      if (!valid) throw new UnauthorizedException('Invalid MFA token');
    }

    const payload = { sub: user.id, email: user.email };
    return { accessToken: this.jwtService.sign(payload) };
  }

  // Security: MFA enrollment flow - generate a secret, show it as a QR code client-side
  async generateMfaSecret(userId: string, email: string) {
    const secret = authenticator.generateSecret();
    await this.usersService.setMfaSecret(userId, secret);
    const otpauthUrl = authenticator.keyuri(email, 'ERP', secret);
    return { secret, otpauthUrl };
  }

  async confirmMfaEnrollment(userId: string, token: string, secret: string) {
    const valid = authenticator.check(token, secret);
    if (!valid) throw new UnauthorizedException('Invalid MFA token');
    await this.usersService.enableMfa(userId);
    return { mfaEnabled: true };
  }
}
