import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        username: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        id: number;
    }>;
    findAll(): Promise<{
        username: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        username: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        id: number;
    } | null>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        username: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        id: number;
    }>;
    remove(id: number): Promise<{
        username: string;
        age: number | null;
        height: number | null;
        weight: number | null;
        gender: string | null;
        goal: string | null;
        id: number;
    }>;
}
