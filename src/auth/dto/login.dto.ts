import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @MinLength(8)
  password: string;

  // Required only once the user has MFA enabled
  @IsOptional()
  @IsString()
  mfaToken?: string;
}
