import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProgressService } from '../users/progress.service';

@Injectable()
export class ProfileService {
  constructor(
    private prisma: PrismaService,
    private progressService: ProgressService,
  ) {}

  async getProfileByTelegramId(telegramId: string) {
    // Получи данные пользователя
    const user = await this.prisma.user.findUnique({
      where: { telegramId },
    });

    if (!user) {
      throw new NotFoundException(
        `Пользователь с Telegram ID ${telegramId} не найден`,
      );
    }

    // Получи данные прогресса
    const progress = await this.prisma.progress.findUnique({
      where: { telegramId },
    });

    // Верни объединённые данные
    return {
      user,
      progress: progress || null,
    };
  }

  async getProfile(telegramId: string) {
    // Получи данные пользователя с прогрессом
    const user = await this.prisma.user.findUnique({
      where: { telegramId },
      include: {
        progress: true,
      },
    });

    if (!user) {
      throw new NotFoundException(
        `Пользователь с Telegram ID ${telegramId} не найден`,
      );
    }

    return user;
  }

  async updateProfile(telegramId: string, updateProfileDto: UpdateProfileDto) {
    // Проверь что пользователь существует
    const user = await this.prisma.user.findUnique({
      where: { telegramId },
    });

    if (!user) {
      throw new NotFoundException(
        `Пользователь с Telegram ID ${telegramId} не найден`,
      );
    }

    // Обнови данные пользователя
    const updatedUser = await this.prisma.user.update({
      where: { telegramId },
      data: {
        age:
          updateProfileDto.age !== undefined ? updateProfileDto.age : undefined,
        height:
          updateProfileDto.height !== undefined
            ? updateProfileDto.height
            : undefined,
        weight:
          updateProfileDto.weight !== undefined
            ? updateProfileDto.weight
            : undefined,
        gender:
          updateProfileDto.gender !== undefined
            ? updateProfileDto.gender
            : undefined,
        goal:
          updateProfileDto.goal !== undefined
            ? updateProfileDto.goal
            : undefined,
        activity:
          updateProfileDto.activity !== undefined
            ? updateProfileDto.activity
            : undefined,
        timeZone:
          updateProfileDto.timeZone !== undefined
            ? updateProfileDto.timeZone
            : undefined,
      },
      include: {
        progress: true,
      },
    });

    // Проверь нужно ли пересчитывать калории и БЖУ
    const fieldsAffectingCalories = [
      'age',
      'height',
      'weight',
      'gender',
      'goal',
      'activity',
    ];
    const hasChanges = fieldsAffectingCalories.some(
      (field) => updateProfileDto[field] !== undefined,
    );

    if (
      hasChanges &&
      updatedUser.age &&
      updatedUser.height &&
      updatedUser.weight &&
      updatedUser.gender &&
      updatedUser.goal &&
      updatedUser.activity
    ) {
      try {
        // Пересчитай калории и БЖУ
        await this.progressService.recalculateOnUserUpdate(telegramId);
      } catch (error) {
        console.error('Error recalculating progress:', error);
      }
    }

    // Верни обновлённый профиль
    const profile = await this.prisma.user.findUnique({
      where: { telegramId },
      include: {
        progress: true,
      },
    });

    return profile;
  }
}
