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
exports.HistoryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let HistoryService = class HistoryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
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
    async getHistoryByDateRange(telegramId, startDate, endDate) {
        const entries = await this.prisma.foodEntry.findMany({
            where: {
                telegramId,
                timestamp: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            orderBy: {
                timestamp: 'desc',
            },
        });
        return entries.map((entry) => this.mapToResponseDto(entry));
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
            currentDiaryMeals: 0,
            oldMeals: 0,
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
                stats.currentDiaryMeals++;
            }
            else {
                stats.oldMeals++;
            }
        });
        return stats;
    }
    async getMealTypeStats(telegramId) {
        const entries = await this.prisma.foodEntry.findMany({
            where: { telegramId },
        });
        const stats = {
            Завтрак: {
                count: 0,
                totalCalories: 0,
                totalProtein: 0,
                totalFat: 0,
                totalCarbs: 0,
            },
            Обед: {
                count: 0,
                totalCalories: 0,
                totalProtein: 0,
                totalFat: 0,
                totalCarbs: 0,
            },
            Ужин: {
                count: 0,
                totalCalories: 0,
                totalProtein: 0,
                totalFat: 0,
                totalCarbs: 0,
            },
            Перекус: {
                count: 0,
                totalCalories: 0,
                totalProtein: 0,
                totalFat: 0,
                totalCarbs: 0,
            },
        };
        entries.forEach((entry) => {
            if (stats[entry.mealType]) {
                stats[entry.mealType].count++;
                const nutrition = entry.nutrition;
                if (nutrition && nutrition.total) {
                    stats[entry.mealType].totalCalories += nutrition.total.calories || 0;
                    stats[entry.mealType].totalProtein += nutrition.total.protein || 0;
                    stats[entry.mealType].totalFat += nutrition.total.fat || 0;
                    stats[entry.mealType].totalCarbs += nutrition.total.carbs || 0;
                }
            }
        });
        return stats;
    }
    async deleteEntry(entryId) {
        const entry = await this.prisma.foodEntry.delete({
            where: { id: entryId },
        });
        return this.mapToResponseDto(entry);
    }
    async deleteAllHistory(telegramId) {
        const result = await this.prisma.foodEntry.deleteMany({
            where: { telegramId },
        });
        return { deletedCount: result.count };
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
exports.HistoryService = HistoryService;
exports.HistoryService = HistoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HistoryService);
//# sourceMappingURL=history.service.js.map