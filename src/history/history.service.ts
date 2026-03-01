import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FoodEntryResponseDto } from '../diary/dto/food-entry-response.dto';

@Injectable()
export class HistoryService {
  constructor(private prisma: PrismaService) {}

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
   * Получить историю за определённый период
   */
  async getHistoryByDateRange(
    telegramId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<FoodEntryResponseDto[]> {
    const entries = await this.prisma.foodEntry.findMany({
      where: {
        telegramId,
        timestamp: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: {
        timestamp: 'desc',
      },
    });

    return entries.map((entry) => this.mapToResponseDto(entry));
  }

  /**
   * Получить статистику полной истории (за все время)
   */
  async getHistoryStats(telegramId: string): Promise<{
    totalCalories: number;
    totalProtein: number;
    totalFat: number;
    totalCarbs: number;
    totalMeals: number;
    currentDiaryMeals: number;
    oldMeals: number;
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
      currentDiaryMeals: 0,
      oldMeals: 0,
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
        stats.currentDiaryMeals++;
      } else {
        stats.oldMeals++;
      }
    });

    return stats;
  }

  /**
   * Получить статистику по типам приема пищи
   */
  async getMealTypeStats(telegramId: string): Promise<{
    [key: string]: {
      count: number;
      totalCalories: number;
      totalProtein: number;
      totalFat: number;
      totalCarbs: number;
    };
  }> {
    const entries = await this.prisma.foodEntry.findMany({
      where: { telegramId },
    });

    const stats = {
      Завтрак: {
        count: 0,
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0,
      },
      Обед: {
        count: 0,
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0,
      },
      Ужин: {
        count: 0,
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0,
      },
      Перекус: {
        count: 0,
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0,
      },
    };

    entries.forEach((entry) => {
      if (stats[entry.mealType]) {
        stats[entry.mealType].count++;
        const nutrition = entry.nutrition as any;
        if (nutrition && nutrition.total) {
          stats[entry.mealType].totalCalories += nutrition.total.calories || 0;
          stats[entry.mealType].totalProtein += nutrition.total.protein || 0;
          stats[entry.mealType].totalFat += nutrition.total.fat || 0;
          stats[entry.mealType].totalCarbs += nutrition.total.carbs || 0;
        }
      }
    });

    return stats;
  }

  /**
   * Удалить конкретную запись из истории (безвозвратно)
   */
  async deleteEntry(entryId: number): Promise<FoodEntryResponseDto> {
    const entry = await this.prisma.foodEntry.delete({
      where: { id: entryId },
    });

    return this.mapToResponseDto(entry);
  }

  /**
   * Удалить всю историю пользователя (безвозвратно)
   */
  async deleteAllHistory(
    telegramId: string,
  ): Promise<{ deletedCount: number }> {
    const result = await this.prisma.foodEntry.deleteMany({
      where: { telegramId },
    });

    return { deletedCount: result.count };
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
