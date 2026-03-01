import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProgressService } from '../users/progress.service';
export declare class ProfileService {
    private prisma;
    private progressService;
    constructor(prisma: PrismaService, progressService: ProgressService);
    getProfileByTelegramId(telegramId: string): Promise<{
        user: {
            id: number;
            telegramId: string;
            age: number | null;
            height: number | null;
            weight: number | null;
            gender: string | null;
            goal: string | null;
            activity: string | null;
            timeZone: string | null;
        };
        progress: {
            id: number;
            telegramId: string;
            targetCalories: number | null;
            gainedCalories: number | null;
            targetProtein: number | null;
            targetFat: number | null;
            targetCarbs: number | null;
            gainedProtein: number | null;
            gainedFat: number | null;
            gainedCarbs: number | null;
        } | null;
    }>;
    getProfile(telegramId: string): Promise<{
        progress: {
            id: number;
            telegramId: string;
            targetCalories: number | null;
            gainedCalories: number | null;
            targetProtein: number | null;
            targetFat: number | null;
            targetCarbs: number | null;
            gainedProtein: number | null;
            gainedFat: number | null;
            gainedCarbs: number | null;
        } | null;
    } & {
        id: number;
        telegramId: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        activity: string | null;
        timeZone: string | null;
    }>;
    updateProfile(telegramId: string, updateProfileDto: UpdateProfileDto): Promise<({
        progress: {
            id: number;
            telegramId: string;
            targetCalories: number | null;
            gainedCalories: number | null;
            targetProtein: number | null;
            targetFat: number | null;
            targetCarbs: number | null;
            gainedProtein: number | null;
            gainedFat: number | null;
            gainedCarbs: number | null;
        } | null;
    } & {
        id: number;
        telegramId: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        activity: string | null;
        timeZone: string | null;
    }) | null>;
}
