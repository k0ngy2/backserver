import { AnalyzeFoodResponseDto } from './dto/analyze-food.dto';
export declare class NutritionService {
    private openai;
    constructor();
    private getModel;
    private cleanJson;
    private roundNutrition;
    private calcTotalFromPer100g;
    private calculateAndRound;
    analyzePhoto(imageUrl: string, mode?: string): Promise<AnalyzeFoodResponseDto>;
    analyzeText(description: string, mode?: string): Promise<AnalyzeFoodResponseDto>;
    validateAnalysis(analysisJson: AnalyzeFoodResponseDto, mode?: string): Promise<AnalyzeFoodResponseDto>;
    correctAnalysis(analysisJson: AnalyzeFoodResponseDto, userDescription: string, mode?: string): Promise<AnalyzeFoodResponseDto>;
    analyzePhotoWithText(imageUrl: string, description: string, mode?: string): Promise<AnalyzeFoodResponseDto>;
    private callOpenAI;
}
