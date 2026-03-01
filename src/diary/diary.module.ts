import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { DiaryService } from './diary.service';
import { DiaryController } from './diary.controller';
import { ProgressService } from '../users/progress.service';

@Module({
  imports: [PrismaModule],
  controllers: [DiaryController],
  providers: [DiaryService, ProgressService],
  exports: [DiaryService],
})
export class DiaryModule {}
