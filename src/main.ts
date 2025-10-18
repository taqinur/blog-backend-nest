import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const apiPrefix = 'api/v1';
  app.setGlobalPrefix(apiPrefix);

  const config = configService.get('app');
  app.enableCors({
    origin: config.CORS_ORIGIN === '*' ? true : config.CORS_ORIGIN.split(','),
    credentials: true,
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Blog API')
    .setDescription('Blog Post Management API')
    .setVersion('1.0')
    .addTag('posts', 'Post management endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  const swaggerPath = 'api-docs';
  SwaggerModule.setup(swaggerPath, app, document);

  const port = config.PORT;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/${swaggerPath}`);
  console.log(`🔗 API base URL: http://localhost:${port}/${apiPrefix}`);
}

bootstrap();
