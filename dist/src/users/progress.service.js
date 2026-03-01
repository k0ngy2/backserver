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
exports.ProgressService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const calories_calculator_1 = require("./utils/calories.calculator");
let ProgressService = class ProgressService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async calculateTargetCalories(telegramId, mode) {
        const user = await this.prisma.user.findUnique({
            where: { telegramId },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с Telegram ID ${telegramId} не найден`);
        }
        if (!user.age ||
            !user.height ||
            !user.weight ||
            !user.gender ||
            !user.goal ||
            !user.activity) {
            throw new common_1.BadRequestException('Требуются все поля: возраст, рост, вес, пол, цель и уровень активности');
        }
        const result = (0, calories_calculator_1.calculateCaloriesV2)({
            age: user.age,
            height: user.height,
            weight: user.weight,
            gender: user.gender,
            goal: user.goal,
            activity: user.activity,
        });
        return result.calories;
    }
    async calculateTargetMacronutrients(telegramId, mode) {
        const user = await this.prisma.user.findUnique({
            where: { telegramId },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Пользователь с Telegram ID ${telegramId} не найден`);
        }
        if (!user.age ||
            !user.height ||
            !user.weight ||
            !user.gender ||
            !user.goal ||
            !user.activity) {
            throw new common_1.BadRequestException('Требуются все поля: возраст, рост, вес, пол, цель и уровень активности');
        }
        const result = (0, calories_calculator_1.calculateCaloriesV2)({
            age: user.age,
            height: user.height,
            weight: user.weight,
            gender: user.gender,
            goal: user.goal,
            activity: user.activity,
        });
        return {
            protein: result.protein,
            fat: result.fat,
            carbs: result.carbs,
        };
    }
    async create(telegramId) {
        const existingProgress = await this.prisma.progress.findUnique({
            where: { telegramId },
        });
        if (existingProgress) {
            throw new common_1.BadRequestException(`Progress для пользователя ${telegramId} уже существует`);
        }
        const targetCalories = await this.calculateTargetCalories(telegramId);
        const macronutrients = await this.calculateTargetMacronutrients(telegramId);
        return await this.prisma.progress.create({
            data: {
                telegramId,
                targetCalories,
                gainedCalories: 0,
                targetProtein: macronutrients.protein,
                targetFat: macronutrients.fat,
                targetCarbs: macronutrients.carbs,
                gainedProtein: 0,
                gainedFat: 0,
                gainedCarbs: 0,
            },
            include: {
                user: true,
            },
        });
    }
    async findByTelegramId(telegramId) {
        let progress = await this.prisma.progress.findUnique({
            where: { telegramId },
            select: {
                id: true,
                telegramId: true,
                targetCalories: true,
                gainedCalories: true,
                targetProtein: true,
                targetFat: true,
                targetCarbs: true,
                gainedProtein: true,
                gainedFat: true,
                gainedCarbs: true,
                user: {
                    select: {
                        id: true,
                        age: true,
                        height: true,
                        weight: true,
                        gender: true,
                        goal: true,
                        activity: true,
                    },
                },
            },
        });
        if (!progress) {
            progress = await this.create(telegramId);
        }
        else if (!progress.targetProtein ||
            !progress.targetFat ||
            !progress.targetCarbs) {
            const macronutrients = await this.calculateTargetMacronutrients(telegramId);
            progress = await this.prisma.progress.update({
                where: { telegramId },
                data: {
                    targetProtein: macronutrients.protein,
                    targetFat: macronutrients.fat,
                    targetCarbs: macronutrients.carbs,
                },
                select: {
                    id: true,
                    telegramId: true,
                    targetCalories: true,
                    gainedCalories: true,
                    targetProtein: true,
                    targetFat: true,
                    targetCarbs: true,
                    gainedProtein: true,
                    gainedFat: true,
                    gainedCarbs: true,
                    user: {
                        select: {
                            id: true,
                            age: true,
                            height: true,
                            weight: true,
                            gender: true,
                            goal: true,
                            activity: true,
                        },
                    },
                },
            });
        }
        return progress;
    }
    async updateGoal(telegramId, newGoal) {
        const user = await this.prisma.user.update({
            where: { telegramId },
            data: { goal: newGoal },
        });
        const targetCalories = await this.calculateTargetCalories(telegramId);
        const macronutrients = await this.calculateTargetMacronutrients(telegramId);
        const progress = await this.prisma.progress.update({
            where: { telegramId },
            data: {
                targetCalories,
                targetProtein: macronutrients.protein,
                targetFat: macronutrients.fat,
                targetCarbs: macronutrients.carbs,
            },
            include: {
                user: true,
            },
        });
        return progress;
    }
    async updateProgress(telegramId, progressDto) {
        const progress = await this.prisma.progress.findUnique({
            where: { telegramId },
        });
        if (!progress) {
            throw new common_1.NotFoundException(`Progress для пользователя ${telegramId} не найден`);
        }
        return await this.prisma.progress.update({
            where: { telegramId },
            data: progressDto,
            include: {
                user: true,
            },
        });
    }
    async recalculateOnUserUpdate(telegramId) {
        const progress = await this.prisma.progress.findUnique({
            where: { telegramId },
        });
        if (!progress) {
            return await this.create(telegramId);
        }
        const targetCalories = await this.calculateTargetCalories(telegramId);
        const macronutrients = await this.calculateTargetMacronutrients(telegramId);
        return await this.prisma.progress.update({
            where: { telegramId },
            data: {
                targetCalories,
                targetProtein: macronutrients.protein,
                targetFat: macronutrients.fat,
                targetCarbs: macronutrients.carbs,
            },
            include: {
                user: true,
            },
        });
    }
    async addMacronutrients(telegramId, macronutrientsData) {
        const progress = await this.prisma.progress.findUnique({
            where: { telegramId },
        });
        if (!progress) {
            throw new common_1.NotFoundException(`Progress для пользователя ${telegramId} не найден`);
        }
        const updateData = {};
        if (macronutrientsData.calories !== undefined) {
            updateData.gainedCalories =
                (progress.gainedCalories || 0) + macronutrientsData.calories;
        }
        if (macronutrientsData.protein !== undefined) {
            updateData.gainedProtein =
                (progress.gainedProtein || 0) + macronutrientsData.protein;
        }
        if (macronutrientsData.fat !== undefined) {
            updateData.gainedFat = (progress.gainedFat || 0) + macronutrientsData.fat;
        }
        if (macronutrientsData.carbs !== undefined) {
            updateData.gainedCarbs =
                (progress.gainedCarbs || 0) + macronutrientsData.carbs;
        }
        return await this.prisma.progress.update({
            where: { telegramId },
            data: updateData,
            include: {
                user: true,
            },
        });
    }
    async resetMacronutrients(telegramId) {
        const progress = await this.prisma.progress.findUnique({
            where: { telegramId },
        });
        if (!progress) {
            throw new common_1.NotFoundException(`Progress для пользователя ${telegramId} не найден`);
        }
        return await this.prisma.progress.update({
            where: { telegramId },
            data: {
                gainedCalories: 0,
                gainedProtein: 0,
                gainedFat: 0,
                gainedCarbs: 0,
            },
            include: {
                user: true,
            },
        });
    }
};
exports.ProgressService = ProgressService;
exports.ProgressService = ProgressService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProgressService);
//# sourceMappingURL=progress.service.js.map