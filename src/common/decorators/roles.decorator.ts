import { SetMetadata } from '@nestjs/common';
import { Role } from '../enums/role.enum';

export const ROLES_KEY = 'roles';

// Usage: @Roles(Role.ADMIN, Role.MANAGER) on a controller or route handler
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
