import { DiaryService } from './diary.service';
import { AddFoodEntryDto } from './dto/add-food-entry.dto';
import { FoodEntryResponseDto } from './dto/food-entry-response.dto';
export declare class DiaryController {
    private readonly diaryService;
    constructor(diaryService: DiaryService);
    addFoodEntry(dto: AddFoodEntryDto): Promise<FoodEntryResponseDto>;
    addToHistoryOnly(dto: AddFoodEntryDto): Promise<FoodEntryResponseDto>;
    getDiary(telegramId: string): Promise<FoodEntryResponseDto[]>;
    getDiaryByMealType(telegramId: string, mealType: string): Promise<FoodEntryResponseDto[]>;
    getDiaryStats(telegramId: string): Promise<{
        totalCalories: number;
        totalProtein: number;
        totalFat: number;
        totalCarbs: number;
        mealCount: number;
    }>;
    resetDiary(telegramId: string): Promise<{
        resetCount: number;
    }>;
    removeFromDiary(entryId: string): Promise<FoodEntryResponseDto>;
    addBackToDiary(entryId: string): Promise<FoodEntryResponseDto>;
}
