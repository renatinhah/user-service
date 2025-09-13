import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as path from 'path';
import * as fs from 'fs';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { User } from './users/user.entity';

@Module({
  imports: [
    // Carrega o .env e deixa global
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Configura TypeORM usando a DATABASE_URL do .env
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const dbUrl = config.get<string>('DATABASE_URL');
        const caPath = path.join(__dirname, '..', 'certs', 'ca.pem');

        return {
          type: 'postgres',
          url: dbUrl,
          ssl: {
            rejectUnauthorized: false,
             // ca: fs.readFileSync(caPath).toString() troca o false pra true em cima
          },
          entities: [User],
          synchronize: true, // cuidado: em produção usar migrations
          autoLoadEntities: true,
        };
      },
    }),
    UsersModule,
    AuthModule,
    // SeedController,
  ],
  controllers: [AppController],
  providers: [AppService /*, UserSeeder*/],
})

export class AppModule /* implements OnModuleInit */ {
  // constructor(private readonly userSeeder: UserSeeder) {}

  // async onModuleInit() {
  //   await this.userSeeder.seed(); // popula banco ao iniciar
  // }
}