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
exports.DiaryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const progress_service_1 = require("../users/progress.service");
let DiaryService = class DiaryService {
    prisma;
    progressService;
    constructor(prisma, progressService) {
        this.prisma = prisma;
        this.progressService = progressService;
    }
    async addFoodEntry(dto) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { telegramId: dto.telegramId },
            });
            if (!user) {
                throw new common_1.BadRequestException('User not found');
            }
            const entry = await this.prisma.foodEntry.create({
                data: {
                    telegramId: dto.telegramId,
                    mealName: dto.mealName,
                    nutrition: dto.nutrition,
                    mealType: dto.mealType,
                    isInDiary: true,
                    isInChart: true,
                },
            });
            const nutrition = entry.nutrition;
            if (nutrition && nutrition.total) {
                await this.progressService.addMacronutrients(dto.telegramId, {
                    calories: nutrition.total.calories || 0,
                    protein: nutrition.total.protein || 0,
                    fat: nutrition.total.fat || 0,
                    carbs: nutrition.total.carbs || 0,
                });
            }
            return this.mapToResponseDto(entry);
        }
        catch (error) {
            throw error;
        }
    }
    async addToHistoryOnly(dto) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { telegramId: dto.telegramId },
            });
            if (!user) {
                throw new common_1.BadRequestException('User not found');
            }
            const entry = await this.prisma.foodEntry.create({
                data: {
                    telegramId: dto.telegramId,
                    mealName: dto.mealName,
                    nutrition: dto.nutrition,
                    mealType: dto.mealType,
                    isInDiary: false,
                    isInChart: false,
                },
            });
            return this.mapToResponseDto(entry);
        }
        catch (error) {
            throw error;
        }
    }
    async getDiary(telegramId) {
        const entries = await this.prisma.foodEntry.findMany({
            where: {
                telegramId,
                isInDiary: true,
            },
            orderBy: {
                timestamp: 'desc',
            },
        });
        return entries.map((entry) => this.mapToResponseDto(entry));
    }
    async getHistory(telegramId) {
        const entries = await this.prisma.foodEntry.findMany({
            where: { telegramId },
            orderBy: {
                timestamp: 'desc',
            },
        });
        return entries.map((entry) => this.mapToResponseDto(entry));
    }
    async getHistoryByMealType(telegramId, mealType) {
        const entries = await this.prisma.foodEntry.findMany({
            where: { telegramId, mealType },
            orderBy: {
                timestamp: 'desc',
            },
        });
        return entries.map((entry) => this.mapToResponseDto(entry));
    }
    async getDiaryByMealType(telegramId, mealType) {
        const entries = await this.prisma.foodEntry.findMany({
            where: { telegramId, mealType, isInDiary: true },
            orderBy: {
                timestamp: 'desc',
            },
        });
        return entries.map((entry) => this.mapToResponseDto(entry));
    }
    async resetDiary(telegramId) {
        const result = await this.prisma.foodEntry.updateMany({
            where: { telegramId, isInDiary: true },
            data: { isInDiary: false },
        });
        await this.progressService.resetMacronutrients(telegramId);
        return { resetCount: result.count };
    }
    async getDiaryStats(telegramId) {
        const entries = await this.prisma.foodEntry.findMany({
            where: { telegramId, isInDiary: true },
        });
        const stats = {
            totalCalories: 0,
            totalProtein: 0,
            totalFat: 0,
            totalCarbs: 0,
            mealCount: entries.length,
        };
        entries.forEach((entry) => {
            const nutrition = entry.nutrition;
            if (nutrition && nutrition.total) {
                stats.totalCalories += nutrition.total.calories || 0;
                stats.totalProtein += nutrition.total.protein || 0;
                stats.totalFat += nutrition.total.fat || 0;
                stats.totalCarbs += nutrition.total.carbs || 0;
            }
        });
        return stats;
    }
    async getHistoryStats(telegramId) {
        const entries = await this.prisma.foodEntry.findMany({
            where: { telegramId },
        });
        const stats = {
            totalCalories: 0,
            totalProtein: 0,
            totalFat: 0,
            totalCarbs: 0,
            totalMeals: entries.length,
            diaryMeals: 0,
        };
        entries.forEach((entry) => {
            const nutrition = entry.nutrition;
            if (nutrition && nutrition.total) {
                stats.totalCalories += nutrition.total.calories || 0;
                stats.totalProtein += nutrition.total.protein || 0;
                stats.totalFat += nutrition.total.fat || 0;
                stats.totalCarbs += nutrition.total.carbs || 0;
            }
            if (entry.isInDiary) {
                stats.diaryMeals++;
            }
        });
        return stats;
    }
    async removeFromDiary(entryId) {
        const entry = await this.prisma.foodEntry.findUnique({
            where: { id: entryId },
        });
        if (!entry) {
            throw new common_1.BadRequestException(`Entry with id ${entryId} not found`);
        }
        if (entry.isInDiary) {
            const nutrition = entry.nutrition;
            if (nutrition && nutrition.total) {
                await this.progressService.addMacronutrients(entry.telegramId, {
                    calories: -(nutrition.total.calories || 0),
                    protein: -(nutrition.total.protein || 0),
                    fat: -(nutrition.total.fat || 0),
                    carbs: -(nutrition.total.carbs || 0),
                });
            }
        }
        const updatedEntry = await this.prisma.foodEntry.update({
            where: { id: entryId },
            data: {
                isInDiary: false,
                isInChart: false,
            },
        });
        return this.mapToResponseDto(updatedEntry);
    }
    async addBackToDiary(entryId) {
        const entry = await this.prisma.foodEntry.findUnique({
            where: { id: entryId },
        });
        if (!entry) {
            throw new common_1.BadRequestException(`Entry with id ${entryId} not found`);
        }
        if (!entry.isInDiary) {
            const nutrition = entry.nutrition;
            if (nutrition && nutrition.total) {
                await this.progressService.addMacronutrients(entry.telegramId, {
                    calories: nutrition.total.calories || 0,
                    protein: nutrition.total.protein || 0,
                    fat: nutrition.total.fat || 0,
                    carbs: nutrition.total.carbs || 0,
                });
            }
        }
        const updatedEntry = await this.prisma.foodEntry.update({
            where: { id: entryId },
            data: { isInDiary: true },
        });
        return this.mapToResponseDto(updatedEntry);
    }
    mapToResponseDto(entry) {
        return {
            id: entry.id,
            telegramId: entry.telegramId,
            timestamp: entry.timestamp,
            mealName: entry.mealName,
            nutrition: entry.nutrition,
            mealType: entry.mealType,
            isInDiary: entry.isInDiary,
            isInChart: entry.isInChart,
        };
    }
};
exports.DiaryService = DiaryService;
exports.DiaryService = DiaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        progress_service_1.ProgressService])
], DiaryService);
//# sourceMappingURL=diary.service.js.map