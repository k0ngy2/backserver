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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistoryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const history_service_1 = require("./history.service");
const food_entry_response_dto_1 = require("../diary/dto/food-entry-response.dto");
let HistoryController = class HistoryController {
    historyService;
    constructor(historyService) {
        this.historyService = historyService;
    }
    async getHistory(telegramId) {
        return this.historyService.getHistory(telegramId);
    }
    async getHistoryByMealType(telegramId, mealType) {
        return this.historyService.getHistoryByMealType(telegramId, mealType);
    }
    async getHistoryByDateRange(telegramId, startDate, endDate) {
        return this.historyService.getHistoryByDateRange(telegramId, new Date(startDate), new Date(endDate));
    }
    async getHistoryStats(telegramId) {
        return this.historyService.getHistoryStats(telegramId);
    }
    async getMealTypeStats(telegramId) {
        return this.historyService.getMealTypeStats(telegramId);
    }
    async deleteEntry(entryId) {
        return this.historyService.deleteEntry(parseInt(entryId));
    }
    async deleteAllHistory(telegramId) {
        return this.historyService.deleteAllHistory(telegramId);
    }
};
exports.HistoryController = HistoryController;
__decorate([
    (0, common_1.Get)(':telegramId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить полную историю',
        description: 'Возвращает все когда-либо добавленные запросы пользователя, как из дневника (isInDiary: true), так и из истории (isInDiary: false)',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Полная история записей',
        type: [food_entry_response_dto_1.FoodEntryResponseDto],
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "getHistory", null);
__decorate([
    (0, common_1.Get)(':telegramId/by-type'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить историю по типу приема пищи',
        description: 'Возвращает историю отфильтрованную по типу приема пищи за все время',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'mealType',
        description: 'Тип приема пищи',
        enum: ['Завтрак', 'Обед', 'Ужин', 'Перекус'],
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Отфильтрованная история',
        type: [food_entry_response_dto_1.FoodEntryResponseDto],
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Query)('mealType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "getHistoryByMealType", null);
__decorate([
    (0, common_1.Get)(':telegramId/date-range'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить историю за период',
        description: 'Возвращает записи за указанный временной период',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'startDate',
        description: 'Начальная дата в формате ISO (YYYY-MM-DD)',
        example: '2026-02-20',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'endDate',
        description: 'Конечная дата в формате ISO (YYYY-MM-DD)',
        example: '2026-02-22',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Записи за указанный период',
        type: [food_entry_response_dto_1.FoodEntryResponseDto],
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Query)('startDate')),
    __param(2, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "getHistoryByDateRange", null);
__decorate([
    (0, common_1.Get)(':telegramId/stats'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить статистику полной истории',
        description: 'Возвращает суммарную статистику по всем записям за все время',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Полная статистика',
        schema: {
            example: {
                totalCalories: 2500,
                totalProtein: 100,
                totalFat: 80,
                totalCarbs: 300,
                totalMeals: 10,
                currentDiaryMeals: 3,
                oldMeals: 7,
            },
        },
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "getHistoryStats", null);
__decorate([
    (0, common_1.Get)(':telegramId/meal-type-stats'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить статистику по типам приема пищи',
        description: 'Возвращает статистику каждого типа приема пищи (завтрак, обед, ужин, перекус) за все время',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Статистика по типам приема пищи',
        schema: {
            example: {
                Завтрак: {
                    count: 10,
                    totalCalories: 2000,
                    totalProtein: 80,
                    totalFat: 50,
                    totalCarbs: 250,
                },
                Обед: {
                    count: 15,
                    totalCalories: 3500,
                    totalProtein: 140,
                    totalFat: 100,
                    totalCarbs: 350,
                },
                Ужин: {
                    count: 12,
                    totalCalories: 2800,
                    totalProtein: 120,
                    totalFat: 80,
                    totalCarbs: 280,
                },
                Перекус: {
                    count: 8,
                    totalCalories: 800,
                    totalProtein: 20,
                    totalFat: 20,
                    totalCarbs: 100,
                },
            },
        },
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "getMealTypeStats", null);
__decorate([
    (0, common_1.Delete)(':telegramId/:entryId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Удалить запись из истории',
        description: 'Полностью удаляет запись из истории (безвозвратно). Эта операция не может быть отменена.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiParam)({
        name: 'entryId',
        description: 'ID записи для удаления',
        example: 1,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Запись успешно удалена из истории',
        type: food_entry_response_dto_1.FoodEntryResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Запись не найдена',
    }),
    __param(0, (0, common_1.Param)('entryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "deleteEntry", null);
__decorate([
    (0, common_1.Delete)(':telegramId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Удалить всю историю',
        description: 'Полностью удаляет всю историю пользователя (безвозвратно). Эта операция не может быть отменена.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'История успешно удалена',
        schema: {
            example: {
                deletedCount: 10,
            },
        },
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HistoryController.prototype, "deleteAllHistory", null);
exports.HistoryController = HistoryController = __decorate([
    (0, swagger_1.ApiTags)('history'),
    (0, common_1.Controller)('history'),
    __metadata("design:paramtypes", [history_service_1.HistoryService])
], HistoryController);
//# sourceMappingURL=history.controller.js.map