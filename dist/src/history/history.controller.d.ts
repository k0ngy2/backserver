import { HistoryService } from './history.service';
import { FoodEntryResponseDto } from '../diary/dto/food-entry-response.dto';
export declare class HistoryController {
    private readonly historyService;
    constructor(historyService: HistoryService);
    getHistory(telegramId: string): Promise<FoodEntryResponseDto[]>;
    getHistoryByMealType(telegramId: string, mealType: string): Promise<FoodEntryResponseDto[]>;
    getHistoryByDateRange(telegramId: string, startDate: string, endDate: string): Promise<FoodEntryResponseDto[]>;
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
    deleteEntry(entryId: string): Promise<FoodEntryResponseDto>;
    deleteAllHistory(telegramId: string): Promise<{
        deletedCount: number;
    }>;
}
