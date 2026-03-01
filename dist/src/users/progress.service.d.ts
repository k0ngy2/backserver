import { PrismaService } from '../prisma/prisma.service';
import { ProgressDto } from './dto/progress.dto';
export declare class ProgressService {
    private prisma;
    constructor(prisma: PrismaService);
    calculateTargetCalories(telegramId: string, mode?: string): Promise<number>;
    calculateTargetMacronutrients(telegramId: string, mode?: string): Promise<{
        protein: number;
        fat: number;
        carbs: number;
    }>;
    create(telegramId: string): Promise<any>;
    findByTelegramId(telegramId: string): Promise<any>;
    updateGoal(telegramId: string, newGoal: string): Promise<any>;
    updateProgress(telegramId: string, progressDto: Partial<ProgressDto>): Promise<any>;
    recalculateOnUserUpdate(telegramId: string): Promise<any>;
    addMacronutrients(telegramId: string, macronutrientsData: {
        calories?: number;
        protein?: number;
        fat?: number;
        carbs?: number;
    }): Promise<any>;
    resetMacronutrients(telegramId: string): Promise<any>;
}
