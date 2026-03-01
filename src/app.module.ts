import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { NutritionModule } from './nutrition/nutrition.module';
import { ProfileModule } from './profile/profile.module';
import { DiaryModule } from './diary/diary.module';
import { HistoryModule } from './history/history.module';
import { ReferralsModule } from './referrals/referrals.module';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { PrismaExceptionFilter } from './common/exceptions/prisma.exception';

@Module({
  imports: [
    ConfigModule.forRoot(),
    UsersModule,
    NutritionModule,
    ProfileModule,
    DiaryModule,
    HistoryModule,
    ReferralsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: PrismaExceptionFilter,
    },
  ],
})
export class AppModule {}
