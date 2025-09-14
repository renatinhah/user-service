import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserResponseDto } from './dto/user-response.dto';
import { CreateUserRequestDto } from './dto/create-user-request.dto';
import { UpdateUserRequestDto } from './dto/update-user-request.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(userDto: CreateUserRequestDto): Promise<UserResponseDto> {
    const user = this.usersRepository.create(userDto);
    const userCreated = await this.usersRepository.save(user);
    return UserResponseDto.fromEntity(userCreated);
  }

  async findByName(username: string): Promise<User | null> {
    const user = await this.usersRepository.findOne({ where: { username } });
    return user || null;
  }

  async findById(id: string): Promise<UserResponseDto | null> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return UserResponseDto.fromEntity(user);
  }

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.usersRepository.find();
    return users.map(UserResponseDto.fromEntity);
  }

  async update(id: string, userDto: UpdateUserRequestDto): Promise<UserResponseDto> {
    const user = await this.usersRepository.preload({ id, ...userDto });
    if (!user) throw new NotFoundException('User not found');
    const updatedUser = await this.usersRepository.save(user);
    return UserResponseDto.fromEntity(updatedUser);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.usersRepository.delete(id);
    return result.affected !== 0;
  }

}
