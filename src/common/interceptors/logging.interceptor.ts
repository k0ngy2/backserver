import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Пропускаем логирование в production
    if (process.env.NODE_ENV === 'production') {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const userAgent = request.get('user-agent') || 'unknown';

    const startTime = Date.now();

    this.logger.log(`📍 ${method} ${url} - User Agent: ${userAgent}`);

    return next.handle().pipe(
      tap({
        next: (data) => {
          const duration = Date.now() - startTime;
          this.logger.log(`✅ ${method} ${url} - ${duration}ms`);
          // Выводим данные, которые отправляем на клиента
          if (data) {
            this.logger.debug(`📤 Response: ${JSON.stringify(data)}`);
          }
        },
        error: (error) => {
          const duration = Date.now() - startTime;
          const errorMessage = error.message || error.toString();
          this.logger.error(
            `❌ ${method} ${url} - ${duration}ms - ${errorMessage}`,
          );
        },
      }),
    );
  }
}
