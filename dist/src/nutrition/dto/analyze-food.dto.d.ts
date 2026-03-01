export declare class AnalyzeFoodDto {
    imageUrl?: string;
    text?: string;
}
export declare class NutritionPerServingDto {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
}
export declare class IngredientDto {
    name: string;
    amount_g: number;
}
export declare class AnalyzeFoodResponseDto {
    dish?: string;
    ingredients?: IngredientDto[];
    estimated_weight_g?: number;
    nutrition?: {
        per_100g: NutritionPerServingDto;
        total: NutritionPerServingDto;
    };
    error?: boolean;
}
