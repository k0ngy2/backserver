import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ProgressService } from './progress.service';
import { ReferralsService } from '../referrals/referrals.service';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private progressService: ProgressService,
    private referralsService: ReferralsService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    // Генерируем реферальный код предварительно
    let referralCode: string;
    try {
      referralCode = await this.referralsService.generateReferralCodeUnique();
    } catch (error) {
      console.error('Error generating referral code:', error);
      throw new Error('Failed to generate referral code');
    }

    // Создай пользователя
    const user = await this.prisma.user.create({
      data: {
        telegramId: createUserDto.telegramId,
        age: createUserDto.age,
        height: createUserDto.height,
        weight: createUserDto.weight,
        gender: createUserDto.gender,
        goal: createUserDto.goal,
        activity: createUserDto.activity,
        timeZone: createUserDto.timeZone,
      },
    });

    // Создаем статистику рефералов с кодом
    try {
      await this.referralsService.createReferralStatsForUser(
        user.telegramId,
        referralCode,
        createUserDto.usedReferralCode,
      );
      user['referralCode'] = referralCode;
    } catch (error) {
      console.error('Error creating referral stats:', error);
    }

    // Если пользователь использовал реф код, увеличиваем счетчик у реферера
    if (createUserDto.usedReferralCode) {
      try {
        await this.referralsService.useReferralCode(
          user.telegramId,
          createUserDto.usedReferralCode,
        );
      } catch (error) {
        console.error('Error using referral code:', error);
        // Пусть ошибка не срывает регистрацию - код может быть невалидным
      }
    }

    // Если у пользователя все требуемые поля для расчета калорий, создай Progress и вернись с targetCalories
    if (
      user.age &&
      user.height &&
      user.weight &&
      user.gender &&
      user.goal &&
      user.activity
    ) {
      try {
        const progress = await this.progressService.create(user.telegramId);
        // Вернись с пользователем + целевыми калориями и БЖУ
        return {
          ...user,
          referralCode,
          targetCalories: progress.targetCalories,
          gainedCalories: progress.gainedCalories,
          targetProtein: progress.targetProtein,
          targetFat: progress.targetFat,
          targetCarbs: progress.targetCarbs,
          gainedProtein: progress.gainedProtein,
          gainedFat: progress.gainedFat,
          gainedCarbs: progress.gainedCarbs,
        };
      } catch (error) {
        console.error('Error creating progress:', error);
        // Если ошибка, просто вернись с пользователем без progress
        return { ...user, referralCode };
      }
    }

    return { ...user, referralCode };
  }

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Пользователь с ID ${id} не найден`);
    }

    return user;
  }

  async findByTelegramId(telegramId: string) {
    const user = await this.prisma.user.findUnique({
      where: { telegramId },
    });

    if (!user) {
      throw new NotFoundException(
        `Пользователь с Telegram ID ${telegramId} не найден`,
      );
    }

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    // Проверяем существование пользователя
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Пользователь с ID ${id} не найден`);
    }

    // Обновляем пользователя
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });

    // Если изменились данные, влияющие на расчет калорий, пересчитай
    const fieldsAffectingCalories = [
      'age',
      'height',
      'weight',
      'gender',
      'goal',
    ];
    const hasChanges = fieldsAffectingCalories.some(
      (field) => updateUserDto[field] !== undefined,
    );

    if (
      hasChanges &&
      updatedUser.age &&
      updatedUser.height &&
      updatedUser.weight &&
      updatedUser.gender &&
      updatedUser.goal
    ) {
      try {
        await this.progressService.recalculateOnUserUpdate(
          updatedUser.telegramId,
        );
      } catch (error) {
        console.error('Error recalculating progress:', error);
      }
    }

    return updatedUser;
  }

  async remove(id: number) {
    // Проверяем существование пользователя
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Пользователь с ID ${id} не найден`);
    }

    return await this.prisma.user.delete({
      where: { id },
    });
  }
}
