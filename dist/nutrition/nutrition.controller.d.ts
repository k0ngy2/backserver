import { NutritionService } from './nutrition.service';
import { AnalyzeFoodDto, AnalyzeFoodResponseDto } from './dto/analyze-food.dto';
export declare class NutritionController {
    private readonly nutritionService;
    constructor(nutritionService: NutritionService);
    analyzeFoodNutrition(dto?: AnalyzeFoodDto, queryText?: string, queryImageUrl?: string, mode?: string): Promise<AnalyzeFoodResponseDto>;
}
