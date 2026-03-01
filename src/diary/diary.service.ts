import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProgressService } from '../users/progress.service';
import { AddFoodEntryDto } from './dto/add-food-entry.dto';
import { FoodEntryResponseDto } from './dto/food-entry-response.dto';

@Injectable()
export class DiaryService {
  constructor(
    private prisma: PrismaService,
    private progressService: ProgressService,
  ) {}

  /**
   * Добавить запись в дневник и историю (когда пользователь выбрал "Добавить в дневник")
   */
  async addFoodEntry(dto: AddFoodEntryDto): Promise<FoodEntryResponseDto> {
    try {
      // Проверяем, существует ли пользователь
      const user = await this.prisma.user.findUnique({
        where: { telegramId: dto.telegramId },
      });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      const entry = await this.prisma.foodEntry.create({
        data: {
          telegramId: dto.telegramId,
          mealName: dto.mealName,
          nutrition: dto.nutrition as any,
          mealType: dto.mealType,
          isInDiary: true,
          isInChart: true,
        },
      });

      // Добавь макронутриенты в Progress (используй total значения)
      const nutrition = entry.nutrition as any;
      if (nutrition && nutrition.total) {
        await this.progressService.addMacronutrients(dto.telegramId, {
          calories: nutrition.total.calories || 0,
          protein: nutrition.total.protein || 0,
          fat: nutrition.total.fat || 0,
          carbs: nutrition.total.carbs || 0,
        });
      }

      return this.mapToResponseDto(entry);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Добавить запись только в историю (когда пользователь выбрал "Продолжить")
   * Запись НЕ будет находиться в дневнике
   */
  async addToHistoryOnly(dto: AddFoodEntryDto): Promise<FoodEntryResponseDto> {
    try {
      // Проверяем, существует ли пользователь
      const user = await this.prisma.user.findUnique({
        where: { telegramId: dto.telegramId },
      });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      const entry = await this.prisma.foodEntry.create({
        data: {
          telegramId: dto.telegramId,
          mealName: dto.mealName,
          nutrition: dto.nutrition as any,
          mealType: dto.mealType,
          isInDiary: false, // Важно: не добавляем в дневник!
          isInChart: false, // Не отображается в графике
        },
      });

      return this.mapToResponseDto(entry);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Получить текущий дневник пользователя (все записи с isInDiary = true)
   */
  async getDiary(telegramId: string): Promise<FoodEntryResponseDto[]> {
    const entries = await this.prisma.foodEntry.findMany({
      where: {
        telegramId,
        isInDiary: true,
      },
      orderBy: {
        timestamp: 'desc',
      },
    });

    return entries.map((entry) => this.mapToResponseDto(entry));
  }

  /**
   * Получить полную историю запросов пользователя (все когда-либо добавляемые записи)
   */
  async getHistory(telegramId: string): Promise<FoodEntryResponseDto[]> {
    const entries = await this.prisma.foodEntry.findMany({
      where: { telegramId },
      orderBy: {
        timestamp: 'desc',
      },
    });

    return entries.map((entry) => this.mapToResponseDto(entry));
  }

  /**
   * Получить историю с фильтром по типу приема пищи
   */
  async getHistoryByMealType(
    telegramId: string,
    mealType: string,
  ): Promise<FoodEntryResponseDto[]> {
    const entries = await this.prisma.foodEntry.findMany({
      where: { telegramId, mealType },
      orderBy: {
        timestamp: 'desc',
      },
    });

    return entries.map((entry) => this.mapToResponseDto(entry));
  }

  /**
   * Получить дневник по типу приема пищи
   */
  async getDiaryByMealType(
    telegramId: string,
    mealType: string,
  ): Promise<FoodEntryResponseDto[]> {
    const entries = await this.prisma.foodEntry.findMany({
      where: { telegramId, mealType, isInDiary: true },
      orderBy: {
        timestamp: 'desc',
      },
    });

    return entries.map((entry) => this.mapToResponseDto(entry));
  }

  /**
   * Очистить дневник (обнулить все записи для пользователя)
   * Важно: isInChart остаётся без изменений!
   */
  async resetDiary(telegramId: string): Promise<{ resetCount: number }> {
    const result = await this.prisma.foodEntry.updateMany({
      where: { telegramId, isInDiary: true },
      data: { isInDiary: false },
      // isInChart остаётся без изменений (не трогаем)
    });

    // Обнули макронутриенты в Progress
    await this.progressService.resetMacronutrients(telegramId);

    return { resetCount: result.count };
  }

  /**
   * Получить статистику дневника
   */
  async getDiaryStats(telegramId: string): Promise<{
    totalCalories: number;
    totalProtein: number;
    totalFat: number;
    totalCarbs: number;
    mealCount: number;
  }> {
    const entries = await this.prisma.foodEntry.findMany({
      where: { telegramId, isInDiary: true },
    });

    const stats = {
      totalCalories: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbs: 0,
      mealCount: entries.length,
    };

    entries.forEach((entry) => {
      const nutrition = entry.nutrition as any;
      if (nutrition && nutrition.total) {
        stats.totalCalories += nutrition.total.calories || 0;
        stats.totalProtein += nutrition.total.protein || 0;
        stats.totalFat += nutrition.total.fat || 0;
        stats.totalCarbs += nutrition.total.carbs || 0;
      }
    });

    return stats;
  }

  /**
   * Получить статистику истории (за все время)
   */
  async getHistoryStats(telegramId: string): Promise<{
    totalCalories: number;
    totalProtein: number;
    totalFat: number;
    totalCarbs: number;
    totalMeals: number;
    diaryMeals: number;
  }> {
    const entries = await this.prisma.foodEntry.findMany({
      where: { telegramId },
    });

    const stats = {
      totalCalories: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbs: 0,
      totalMeals: entries.length,
      diaryMeals: 0,
    };

    entries.forEach((entry) => {
      const nutrition = entry.nutrition as any;
      if (nutrition && nutrition.total) {
        stats.totalCalories += nutrition.total.calories || 0;
        stats.totalProtein += nutrition.total.protein || 0;
        stats.totalFat += nutrition.total.fat || 0;
        stats.totalCarbs += nutrition.total.carbs || 0;
      }

      if (entry.isInDiary) {
        stats.diaryMeals++;
      }
    });

    return stats;
  }

  /**
   * Удалить конкретную запись из дневника (не из истории)
   */
  async removeFromDiary(entryId: number): Promise<FoodEntryResponseDto> {
    const entry = await this.prisma.foodEntry.findUnique({
      where: { id: entryId },
    });

    if (!entry) {
      throw new BadRequestException(`Entry with id ${entryId} not found`);
    }

    // Если запись была в дневнике, вычти макронутриенты из Progress
    if (entry.isInDiary) {
      const nutrition = entry.nutrition as any;
      if (nutrition && nutrition.total) {
        await this.progressService.addMacronutrients(entry.telegramId, {
          calories: -(nutrition.total.calories || 0),
          protein: -(nutrition.total.protein || 0),
          fat: -(nutrition.total.fat || 0),
          carbs: -(nutrition.total.carbs || 0),
        });
      }
    }

    const updatedEntry = await this.prisma.foodEntry.update({
      where: { id: entryId },
      data: { 
        isInDiary: false,
        isInChart: false,
      },
    });

    return this.mapToResponseDto(updatedEntry);
  }

  /**
   * Добавить запись обратно в дневник
   */
  async addBackToDiary(entryId: number): Promise<FoodEntryResponseDto> {
    const entry = await this.prisma.foodEntry.findUnique({
      where: { id: entryId },
    });

    if (!entry) {
      throw new BadRequestException(`Entry with id ${entryId} not found`);
    }

    // Если запись была не в дневнике, добавь макронутриенты обратно в Progress
    if (!entry.isInDiary) {
      const nutrition = entry.nutrition as any;
      if (nutrition && nutrition.total) {
        await this.progressService.addMacronutrients(entry.telegramId, {
          calories: nutrition.total.calories || 0,
          protein: nutrition.total.protein || 0,
          fat: nutrition.total.fat || 0,
          carbs: nutrition.total.carbs || 0,
        });
      }
    }

    const updatedEntry = await this.prisma.foodEntry.update({
      where: { id: entryId },
      data: { isInDiary: true },
    });

    return this.mapToResponseDto(updatedEntry);
  }

  private mapToResponseDto(entry: any): FoodEntryResponseDto {
    return {
      id: entry.id,
      telegramId: entry.telegramId,
      timestamp: entry.timestamp,
      mealName: entry.mealName,
      nutrition: entry.nutrition,
      mealType: entry.mealType,
      isInDiary: entry.isInDiary,
      isInChart: entry.isInChart,
    };
  }
}
