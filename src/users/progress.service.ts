import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProgressDto } from './dto/progress.dto';
import { calculateCaloriesV2 } from './utils/calories.calculator';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async calculateTargetCalories(
    telegramId: string,
    mode?: string,
  ): Promise<number> {
    // Получи данные пользователя
    const user = await this.prisma.user.findUnique({
      where: { telegramId },
    });

    if (!user) {
      throw new NotFoundException(
        `Пользователь с Telegram ID ${telegramId} не найден`,
      );
    }

    if (
      !user.age ||
      !user.height ||
      !user.weight ||
      !user.gender ||
      !user.goal ||
      !user.activity
    ) {
      throw new BadRequestException(
        'Требуются все поля: возраст, рост, вес, пол, цель и уровень активности',
      );
    }

    // Используй формулу для расчета
    const result = calculateCaloriesV2({
      age: user.age,
      height: user.height,
      weight: user.weight,
      gender: user.gender as 'М' | 'Ж',
      goal: user.goal as 'Похудение' | 'Поддержка' | 'Набор',
      activity: user.activity as
        | 'Минимальная активность'
        | 'Лёгкая активность'
        | 'Средняя активность'
        | 'Высокая активность',
    });

    return result.calories;
  }

  async calculateTargetMacronutrients(
    telegramId: string,
    mode?: string,
  ): Promise<{ protein: number; fat: number; carbs: number }> {
    // Получи данные пользователя
    const user = await this.prisma.user.findUnique({
      where: { telegramId },
    });

    if (!user) {
      throw new NotFoundException(
        `Пользователь с Telegram ID ${telegramId} не найден`,
      );
    }

    if (
      !user.age ||
      !user.height ||
      !user.weight ||
      !user.gender ||
      !user.goal ||
      !user.activity
    ) {
      throw new BadRequestException(
        'Требуются все поля: возраст, рост, вес, пол, цель и уровень активности',
      );
    }

    // Используй формулу для расчета
    const result = calculateCaloriesV2({
      age: user.age,
      height: user.height,
      weight: user.weight,
      gender: user.gender as 'М' | 'Ж',
      goal: user.goal as 'Похудение' | 'Поддержка' | 'Набор',
      activity: user.activity as
        | 'Минимальная активность'
        | 'Лёгкая активность'
        | 'Средняя активность'
        | 'Высокая активность',
    });

    return {
      protein: result.protein,
      fat: result.fat,
      carbs: result.carbs,
    };
  }

  async create(telegramId: string): Promise<any> {
    // Проверь существует ли уже Progress для этого пользователя
    const existingProgress = await this.prisma.progress.findUnique({
      where: { telegramId },
    });

    if (existingProgress) {
      throw new BadRequestException(
        `Progress для пользователя ${telegramId} уже существует`,
      );
    }

    // Рассчитай целевые калории
    const targetCalories = await this.calculateTargetCalories(telegramId);

    // Рассчитай целевые БЖУ
    const macronutrients = await this.calculateTargetMacronutrients(telegramId);

    // Создай новый Progress
    return await this.prisma.progress.create({
      data: {
        telegramId,
        targetCalories,
        gainedCalories: 0,
        targetProtein: macronutrients.protein,
        targetFat: macronutrients.fat,
        targetCarbs: macronutrients.carbs,
        gainedProtein: 0,
        gainedFat: 0,
        gainedCarbs: 0,
      },
      include: {
        user: true,
      },
    });
  }

  async findByTelegramId(telegramId: string): Promise<any> {
    let progress = await this.prisma.progress.findUnique({
      where: { telegramId },
      select: {
        id: true,
        telegramId: true,
        targetCalories: true,
        gainedCalories: true,
        targetProtein: true,
        targetFat: true,
        targetCarbs: true,
        gainedProtein: true,
        gainedFat: true,
        gainedCarbs: true,
        user: {
          select: {
            id: true,
            age: true,
            height: true,
            weight: true,
            gender: true,
            goal: true,
            activity: true,
          },
        },
      },
    });

    if (!progress) {
      // Если Progress не существует, создай его
      progress = await this.create(telegramId);
    } else if (
      !progress.targetProtein ||
      !progress.targetFat ||
      !progress.targetCarbs
    ) {
      // Если БЖУ не заполнены, рассчитай и обнови
      const macronutrients =
        await this.calculateTargetMacronutrients(telegramId);
      progress = await this.prisma.progress.update({
        where: { telegramId },
        data: {
          targetProtein: macronutrients.protein,
          targetFat: macronutrients.fat,
          targetCarbs: macronutrients.carbs,
        },
        select: {
          id: true,
          telegramId: true,
          targetCalories: true,
          gainedCalories: true,
          targetProtein: true,
          targetFat: true,
          targetCarbs: true,
          gainedProtein: true,
          gainedFat: true,
          gainedCarbs: true,
          user: {
            select: {
              id: true,
              age: true,
              height: true,
              weight: true,
              gender: true,
              goal: true,
              activity: true,
            },
          },
        },
      });
    }

    return progress;
  }

  async updateGoal(telegramId: string, newGoal: string): Promise<any> {
    // Обнови цель в User
    const user = await this.prisma.user.update({
      where: { telegramId },
      data: { goal: newGoal },
    });

    // Пересчитай целевые калории на основе новой цели
    const targetCalories = await this.calculateTargetCalories(telegramId);

    // Пересчитай целевые БЖУ на основе новой цели
    const macronutrients = await this.calculateTargetMacronutrients(telegramId);

    // Обнови Progress
    const progress = await this.prisma.progress.update({
      where: { telegramId },
      data: {
        targetCalories,
        targetProtein: macronutrients.protein,
        targetFat: macronutrients.fat,
        targetCarbs: macronutrients.carbs,
      },
      include: {
        user: true,
      },
    });

    return progress;
  }

  async updateProgress(
    telegramId: string,
    progressDto: Partial<ProgressDto>,
  ): Promise<any> {
    const progress = await this.prisma.progress.findUnique({
      where: { telegramId },
    });

    if (!progress) {
      throw new NotFoundException(
        `Progress для пользователя ${telegramId} не найден`,
      );
    }

    return await this.prisma.progress.update({
      where: { telegramId },
      data: progressDto,
      include: {
        user: true,
      },
    });
  }

  async recalculateOnUserUpdate(telegramId: string): Promise<any> {
    // Проверь существует ли Progress
    const progress = await this.prisma.progress.findUnique({
      where: { telegramId },
    });

    if (!progress) {
      // Если нет, создай
      return await this.create(telegramId);
    }

    // Пересчитай целевые калории
    const targetCalories = await this.calculateTargetCalories(telegramId);

    // Пересчитай целевые БЖУ
    const macronutrients = await this.calculateTargetMacronutrients(telegramId);

    return await this.prisma.progress.update({
      where: { telegramId },
      data: {
        targetCalories,
        targetProtein: macronutrients.protein,
        targetFat: macronutrients.fat,
        targetCarbs: macronutrients.carbs,
      },
      include: {
        user: true,
      },
    });
  }

  async addMacronutrients(
    telegramId: string,
    macronutrientsData: {
      calories?: number;
      protein?: number;
      fat?: number;
      carbs?: number;
    },
  ): Promise<any> {
    const progress = await this.prisma.progress.findUnique({
      where: { telegramId },
    });

    if (!progress) {
      throw new NotFoundException(
        `Progress для пользователя ${telegramId} не найден`,
      );
    }

    // Подготовь данные для обновления
    const updateData: any = {};

    if (macronutrientsData.calories !== undefined) {
      updateData.gainedCalories =
        (progress.gainedCalories || 0) + macronutrientsData.calories;
    }

    if (macronutrientsData.protein !== undefined) {
      updateData.gainedProtein =
        (progress.gainedProtein || 0) + macronutrientsData.protein;
    }

    if (macronutrientsData.fat !== undefined) {
      updateData.gainedFat = (progress.gainedFat || 0) + macronutrientsData.fat;
    }

    if (macronutrientsData.carbs !== undefined) {
      updateData.gainedCarbs =
        (progress.gainedCarbs || 0) + macronutrientsData.carbs;
    }

    return await this.prisma.progress.update({
      where: { telegramId },
      data: updateData,
      include: {
        user: true,
      },
    });
  }

  async resetMacronutrients(telegramId: string): Promise<any> {
    const progress = await this.prisma.progress.findUnique({
      where: { telegramId },
    });

    if (!progress) {
      throw new NotFoundException(
        `Progress для пользователя ${telegramId} не найден`,
      );
    }

    return await this.prisma.progress.update({
      where: { telegramId },
      data: {
        gainedCalories: 0,
        gainedProtein: 0,
        gainedFat: 0,
        gainedCarbs: 0,
      },
      include: {
        user: true,
      },
    });
  }
}
