import { Exclude, Expose, plainToClass } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../user.entity';

export class UserResponseDto {
  @ApiProperty({ example: 'b9f8a1d2-3c4e-4d5f-9a8b-2c3d4e5f6a7b' })
  @Expose()
  id!: string; // UUID

  @ApiProperty({ example: 'user name' })
  @Expose()
  username!: string;

  @ApiProperty({ example: 'admin' })
  @Expose()
  role!: string;

  @ApiProperty({ example: true })
  @Expose()
  isActive!: boolean;

  @ApiProperty({ example: '2025-09-14T10:00:00.000Z', nullable: true })
  @Expose()
  lastLogin!: Date | null;

  @ApiProperty({ example: '+55 31 99999-9999' })
  @Expose()
  phone!: string;

  @ApiProperty({ example: 'America/Sao_Paulo' })
  @Expose()
  timezone!: string;

  @ApiProperty({ example: 8 })
  @Expose()
  windowHours!: number;

  @ApiProperty({ example: 5 })
  @Expose()
  maxAttempts!: number;

  @ApiProperty({ example: ['email', 'sms'] })
  @Expose()
  channels!: string[];

  @ApiProperty({ example: '2025-09-14T09:00:00.000Z' })
  @Expose()
  createdAt!: Date;

  @Exclude()
  password?: string;

  
  // converte entidade User para DTO
   
  static fromEntity(user: User): UserResponseDto {
    return plainToClass(UserResponseDto, user, { excludeExtraneousValues: true });
  }

  // converte um DTO de volta para a entidade User
  static toEntity(userDto: User): UserResponseDto {
    return plainToClass(UserResponseDto, userDto, { excludeExtraneousValues: true });
  }
  
}
