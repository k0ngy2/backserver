import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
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
