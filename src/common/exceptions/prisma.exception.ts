import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Catch(PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private logger = new Logger('PrismaException');

  catch(exception: PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    // Обработка потери соединения с БД
    if (exception.code === 'P1017') {
      this.logger.error(
        `Потеря соединения с БД при запросе ${request.method} ${request.url}`,
        exception,
      );

      return response.status(HttpStatus.SERVICE_UNAVAILABLE).json({
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        message:
          'База данных временно недоступна. Пожалуйста, повторите попытку через несколько секунд.',
        error: 'Service Unavailable',
        path: request.url,
      });
    }

    // Обработка других ошибок Prisma
    this.logger.error(
      `Ошибка Prisma ${exception.code} при запросе ${request.method} ${request.url}`,
      exception,
    );

    return response.status(HttpStatus.BAD_REQUEST).json({
      statusCode: HttpStatus.BAD_REQUEST,
      message: 'Ошибка при обработке запроса',
      error: exception.code,
      path: request.url,
    });
  }
}
