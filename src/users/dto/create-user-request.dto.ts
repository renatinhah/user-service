import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsOptional, IsArray, IsNumber } from 'class-validator';

export class CreateUserRequestDto {
  @ApiProperty({ example: 'user name' })
  @IsString()
  username!: string;

  @ApiProperty({ example: '123456' })
  @IsString()
  password!: string;

  @ApiProperty({ example: 'admin', default: 'user' })
  @IsOptional()
  @IsString()
  role?: string;

  @ApiProperty({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ example: '+55 31 99999-9999' })
  @IsString()
  phone!: string;

  @ApiProperty({ example: 'America/Sao_Paulo' })
  @IsString()
  timezone!: string;

  @ApiProperty({ example: 8 })
  @IsNumber()
  windowHours!: number;

  @ApiProperty({ example: 5 })
  @IsNumber()
  maxAttempts!: number;

  @ApiProperty({ example: ['email', 'sms'], default: [] })
  @IsArray()
  channels!: string[];
}
