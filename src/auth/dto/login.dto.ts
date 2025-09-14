import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'user name' })
  username: string;

  @ApiProperty({ example: '123456' })
  password: string;

  constructor(username: string, password: string) {
    this.username = username;
    this.password = password;
  }
}
