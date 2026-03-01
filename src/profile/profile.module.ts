import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { PrismaService } from '../prisma/prisma.service';
import { ProgressService } from '../users/progress.service';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService, PrismaService, ProgressService],
  exports: [ProfileService],
})
export class ProfileModule {}
