import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ProgressService } from './progress.service';
import { ReferralsService } from '../referrals/referrals.service';
export declare class UsersService {
    private prisma;
    private progressService;
    private referralsService;
    constructor(prisma: PrismaService, progressService: ProgressService, referralsService: ReferralsService);
    create(createUserDto: CreateUserDto): Promise<{
        referralCode: string;
        targetCalories: any;
        gainedCalories: any;
        targetProtein: any;
        targetFat: any;
        targetCarbs: any;
        gainedProtein: any;
        gainedFat: any;
        gainedCarbs: any;
        id: number;
        telegramId: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        activity: string | null;
        timeZone: string | null;
    } | {
        referralCode: string;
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
    findAll(): Promise<{
        id: number;
        telegramId: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        activity: string | null;
        timeZone: string | null;
    }[]>;
    findOne(id: number): Promise<{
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
    findByTelegramId(telegramId: string): Promise<{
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
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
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
    remove(id: number): Promise<{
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
}
