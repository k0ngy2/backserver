import { ProgressService } from './progress.service';
import { ProgressDto, UpdateProgressGoalDto } from './dto/progress.dto';
import { AddMacronutrientsDto } from './dto/add-macronutrients.dto';
export declare class ProgressController {
    private readonly progressService;
    constructor(progressService: ProgressService);
    getProgress(telegramId: string): Promise<any>;
    updateGoal(telegramId: string, updateGoalDto: UpdateProgressGoalDto): Promise<any>;
    updateProgress(telegramId: string, progressDto: Partial<ProgressDto>): Promise<any>;
    getMacronutrients(telegramId: string): Promise<{
        protein: number;
        fat: number;
        carbs: number;
    }>;
    addMacronutrients(telegramId: string, addMacronutrientsDto: Omit<AddMacronutrientsDto, 'telegramId'>): Promise<any>;
}
