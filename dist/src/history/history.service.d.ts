import { PrismaService } from '../prisma/prisma.service';
import { FoodEntryResponseDto } from '../diary/dto/food-entry-response.dto';
export declare class HistoryService {
    private prisma;
    constructor(prisma: PrismaService);
    getHistory(telegramId: string): Promise<FoodEntryResponseDto[]>;
    getHistoryByMealType(telegramId: string, mealType: string): Promise<FoodEntryResponseDto[]>;
    getHistoryByDateRange(telegramId: string, startDate: Date, endDate: Date): Promise<FoodEntryResponseDto[]>;
    getHistoryStats(telegramId: string): Promise<{
        totalCalories: number;
        totalProtein: number;
        totalFat: number;
        totalCarbs: number;
        totalMeals: number;
        currentDiaryMeals: number;
        oldMeals: number;
    }>;
    getMealTypeStats(telegramId: string): Promise<{
        [key: string]: {
            count: number;
            totalCalories: number;
            totalProtein: number;
            totalFat: number;
            totalCarbs: number;
        };
    }>;
    deleteEntry(entryId: number): Promise<FoodEntryResponseDto>;
    deleteAllHistory(telegramId: string): Promise<{
        deletedCount: number;
    }>;
    private mapToResponseDto;
}
