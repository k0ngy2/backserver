"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const progress_service_1 = require("./progress.service");
const referrals_service_1 = require("../referrals/referrals.service");
let UsersService = class UsersService {
    prisma;
    progressService;
    referralsService;
    constructor(prisma, progressService, referralsService) {
        this.prisma = prisma;
        this.progressService = progressService;
        this.referralsService = referralsService;
    }
    async create(createUserDto) {
        let referralCode;
        try {
            referralCode = await this.referralsService.generateReferralCodeUnique();
        }
        catch (error) {
            console.error('Error generating referral code:', error);
            throw new Error('Failed to generate referral code');
        }
        const user = await this.prisma.user.create({
            data: {
                telegramId: createUserDto.telegramId,
                age: createUserDto.age,
                height: createUserDto.height,
                weight: createUserDto.weight,
                gender: createUserDto.gender,
                goal: createUserDto.goal,
                activity: createUserDto.activity,
                timeZone: createUserDto.timeZone,
            },
        });
        try {
            await this.referralsService.createReferralStatsForUser(user.telegramId, referralCode, createUserDto.usedReferralCode);
            user['referralCode'] = referralCode;
        }
        catch (error) {
            console.error('Error creating referral stats:', error);
        }
        if (createUserDto.usedReferralCode) {
            try {
                await this.referralsService.useReferralCode(user.telegramId, createUserDto.usedReferralCode);
            }
            catch (error) {
                console.error('Error using referral code:', error);
            }
        }
        if (user.age &&
            user.height &&
            user.weight &&
            user.gender &&
            user.goal &&
            user.activity) {
            try {
                const progress = await this.progressService.create(user.telegramId);
                return {
                    ...user,
                    referralCode,
                    targetCalories: progress.targetCalories,
                    gainedCalories: progress.gainedCalories,
                    targetProtein: progress.targetProtein,
                    targetFat: progress.targetFat,
                    targetCarbs: progress.targetCarbs,
                    gainedProtein: progress.gainedProtein,
                    gainedFat: progress.gainedFat,
                    gainedCarbs: progress.gainedCarbs,
                };
            }
            catch (error) {
                console.error('Error creating progress:', error);
                return { ...user, referralCode };
            }
        }
        return { ...user, referralCode };
    }
    async findAll() {
        return await this.prisma.user.findMany();
    }
    async findOne(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с ID ${id} не найден`);
        }
        return user;
    }
    async findByTelegramId(telegramId) {
        const user = await this.prisma.user.findUnique({
            where: { telegramId },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с Telegram ID ${telegramId} не найден`);
        }
        return user;
    }
    async update(id, updateUserDto) {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с ID ${id} не найден`);
        }
        const updatedUser = await this.prisma.user.update({
            where: { id },
            data: updateUserDto,
        });
        const fieldsAffectingCalories = [
            'age',
            'height',
            'weight',
            'gender',
            'goal',
        ];
        const hasChanges = fieldsAffectingCalories.some((field) => updateUserDto[field] !== undefined);
        if (hasChanges &&
            updatedUser.age &&
            updatedUser.height &&
            updatedUser.weight &&
            updatedUser.gender &&
            updatedUser.goal) {
            try {
                await this.progressService.recalculateOnUserUpdate(updatedUser.telegramId);
            }
            catch (error) {
                console.error('Error recalculating progress:', error);
            }
        }
        return updatedUser;
    }
    async remove(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с ID ${id} не найден`);
        }
        return await this.prisma.user.delete({
            where: { id },
        });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        progress_service_1.ProgressService,
        referrals_service_1.ReferralsService])
], UsersService);
//# sourceMappingURL=users.service.js.map