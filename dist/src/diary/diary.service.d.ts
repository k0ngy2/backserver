import { PrismaService } from '../prisma/prisma.service';
import { ProgressService } from '../users/progress.service';
import { AddFoodEntryDto } from './dto/add-food-entry.dto';
import { FoodEntryResponseDto } from './dto/food-entry-response.dto';
export declare class DiaryService {
    private prisma;
    private progressService;
    constructor(prisma: PrismaService, progressService: ProgressService);
    addFoodEntry(dto: AddFoodEntryDto): Promise<FoodEntryResponseDto>;
    addToHistoryOnly(dto: AddFoodEntryDto): Promise<FoodEntryResponseDto>;
    getDiary(telegramId: string): Promise<FoodEntryResponseDto[]>;
    getHistory(telegramId: string): Promise<FoodEntryResponseDto[]>;
    getHistoryByMealType(telegramId: string, mealType: string): Promise<FoodEntryResponseDto[]>;
    getDiaryByMealType(telegramId: string, mealType: string): Promise<FoodEntryResponseDto[]>;
    resetDiary(telegramId: string): Promise<{
        resetCount: number;
    }>;
    getDiaryStats(telegramId: string): Promise<{
        totalCalories: number;
        totalProtein: number;
        totalFat: number;
        totalCarbs: number;
        mealCount: number;
    }>;
    getHistoryStats(telegramId: string): Promise<{
        totalCalories: number;
        totalProtein: number;
        totalFat: number;
        totalCarbs: number;
        totalMeals: number;
        diaryMeals: number;
    }>;
    removeFromDiary(entryId: number): Promise<FoodEntryResponseDto>;
    addBackToDiary(entryId: number): Promise<FoodEntryResponseDto>;
    private mapToResponseDto;
}
