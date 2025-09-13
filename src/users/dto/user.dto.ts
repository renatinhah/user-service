import { Exclude, Expose, plainToClass } from 'class-transformer';
import { User } from '../user.entity';

export class UserDto {
  @Expose()
  id!: string; // UUID

  @Expose()
  username!: string;

  @Expose()
  role!: string;

  @Expose()
  isActive!: boolean;

  @Expose()
  lastLogin!: Date | null;

  @Expose()
  phone!: string;

  @Expose()
  timezone!: string;

  @Expose()
  windowHours!: number;

  @Expose()
  maxAttempts!: number;

  @Expose()
  channels!: string[];

  @Expose()
  createdAt!: Date;

  @Exclude()
  password?: string; // nunca expor a senha

  /**
   * Converte a entidade User para DTO
   */
  static fromEntity(user: User): UserDto {
    return plainToClass(UserDto, user, { excludeExtraneousValues: true });
  }

  /**
   * Converte um DTO de volta para a entidade User
   * Útil para criar ou atualizar registros no banco
   */
  static toEntity(userDto: UserDto): User {
    return {
      ...userDto,
      password: userDto.password || '',
    };
  }
  
}
