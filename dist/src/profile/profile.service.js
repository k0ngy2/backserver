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
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const progress_service_1 = require("../users/progress.service");
let ProfileService = class ProfileService {
    prisma;
    progressService;
    constructor(prisma, progressService) {
        this.prisma = prisma;
        this.progressService = progressService;
    }
    async getProfileByTelegramId(telegramId) {
        const user = await this.prisma.user.findUnique({
            where: { telegramId },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с Telegram ID ${telegramId} не найден`);
        }
        const progress = await this.prisma.progress.findUnique({
            where: { telegramId },
        });
        return {
            user,
            progress: progress || null,
        };
    }
    async getProfile(telegramId) {
        const user = await this.prisma.user.findUnique({
            where: { telegramId },
            include: {
                progress: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с Telegram ID ${telegramId} не найден`);
        }
        return user;
    }
    async updateProfile(telegramId, updateProfileDto) {
        const user = await this.prisma.user.findUnique({
            where: { telegramId },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с Telegram ID ${telegramId} не найден`);
        }
        const updatedUser = await this.prisma.user.update({
            where: { telegramId },
            data: {
                age: updateProfileDto.age !== undefined ? updateProfileDto.age : undefined,
                height: updateProfileDto.height !== undefined
                    ? updateProfileDto.height
                    : undefined,
                weight: updateProfileDto.weight !== undefined
                    ? updateProfileDto.weight
                    : undefined,
                gender: updateProfileDto.gender !== undefined
                    ? updateProfileDto.gender
                    : undefined,
                goal: updateProfileDto.goal !== undefined
                    ? updateProfileDto.goal
                    : undefined,
                activity: updateProfileDto.activity !== undefined
                    ? updateProfileDto.activity
                    : undefined,
                timeZone: updateProfileDto.timeZone !== undefined
                    ? updateProfileDto.timeZone
                    : undefined,
            },
            include: {
                progress: true,
            },
        });
        const fieldsAffectingCalories = [
            'age',
            'height',
            'weight',
            'gender',
            'goal',
            'activity',
        ];
        const hasChanges = fieldsAffectingCalories.some((field) => updateProfileDto[field] !== undefined);
        if (hasChanges &&
            updatedUser.age &&
            updatedUser.height &&
            updatedUser.weight &&
            updatedUser.gender &&
            updatedUser.goal &&
            updatedUser.activity) {
            try {
                await this.progressService.recalculateOnUserUpdate(telegramId);
            }
            catch (error) {
                console.error('Error recalculating progress:', error);
            }
        }
        const profile = await this.prisma.user.findUnique({
            where: { telegramId },
            include: {
                progress: true,
            },
        });
        return profile;
    }
};
exports.ProfileService = ProfileService;
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        progress_service_1.ProgressService])
], ProfileService);
//# sourceMappingURL=profile.service.js.map