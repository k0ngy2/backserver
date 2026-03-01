import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
    findByTelegramOrAll(telegramId?: string): Promise<{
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
    findByTelegram(telegramId: string): Promise<{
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
