import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as net from 'net';

async function findAvailablePort(startPort: number): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = net.createServer();

    server.once('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        resolve(findAvailablePort(startPort + 1));
      } else {
        reject(err);
      }
    });

    server.once('listening', () => {
      const port = (server.address() as net.AddressInfo).port;
      server.close();
      resolve(port);
    });

    server.listen(startPort);
  });
}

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
    .addTag('diary', 'Дневник пища и записей')
    .addTag('history', 'История всех записей')
    .addServer('http://localhost:4000', 'Development')
    .addServer('https://api.example.com', 'Production')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = await findAvailablePort(
    parseInt(process.env.PORT ?? '4000', 10),
  );
  await app.listen(port);
  console.log(`🚀 Server is running on http://localhost:${port}`);
  console.log(
    `Application started at http://localhost:${process.env.PORT ?? 4000}`,
  );
  console.log(
    `Swagger UI available at http://localhost:${process.env.PORT ?? 4000}/api`,
  );
}
bootstrap();
