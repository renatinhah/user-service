import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // opcional: prefix global
  app.setGlobalPrefix('api');

  // Build do documento OpenAPI
  const config = new DocumentBuilder()
    .setTitle('CarePing API - User')
    .setDescription('API de usuários e autenticação')
    .setVersion('1.0')
    // .addTag('users', 'Operações de usuário') // pode adicionar tags aqui
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    // se você quer que os endpoints apareçam com o global prefix 'api'
    ignoreGlobalPrefix: false,
  });

  // Rota da UI do Swagger
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  await app.listen(3000);
}
bootstrap();
