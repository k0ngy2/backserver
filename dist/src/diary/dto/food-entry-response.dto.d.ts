import { NutritionDto } from './nutrition.dto';
export declare class FoodEntryResponseDto {
    id: number;
    telegramId: string;
    timestamp: Date;
    mealName: string;
    nutrition: NutritionDto;
    mealType: string;
    isInDiary: boolean;
    isInChart: boolean;
}
