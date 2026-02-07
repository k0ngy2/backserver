import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  // Swagger Configuration
  const config = new DocumentBuilder()
    .setTitle('Food Nutrition API')
    .setDescription(
      'API для анализа фотографий и описаний продуктов с помощью OpenAI',
    )
    .setVersion('1.0')
    .addTag('food', 'Анализ продуктов питания')
    .addTag('users', 'Управление пользователями')
    .addServer('http://localhost:3000', 'Development')
    .addServer('https://api.example.com', 'Production')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Application started at http://localhost:${process.env.PORT ?? 3000}`,
  );
  console.log(
    `Swagger UI available at http://localhost:${process.env.PORT ?? 3000}/api`,
  );
}
bootstrap();
