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
exports.DiaryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const diary_service_1 = require("./diary.service");
const add_food_entry_dto_1 = require("./dto/add-food-entry.dto");
const food_entry_response_dto_1 = require("./dto/food-entry-response.dto");
let DiaryController = class DiaryController {
    diaryService;
    constructor(diaryService) {
        this.diaryService = diaryService;
    }
    async addFoodEntry(dto) {
        return this.diaryService.addFoodEntry(dto);
    }
    async addToHistoryOnly(dto) {
        return this.diaryService.addToHistoryOnly(dto);
    }
    async getDiary(telegramId) {
        return this.diaryService.getDiary(telegramId);
    }
    async getDiaryByMealType(telegramId, mealType) {
        return this.diaryService.getDiaryByMealType(telegramId, mealType);
    }
    async getDiaryStats(telegramId) {
        return this.diaryService.getDiaryStats(telegramId);
    }
    async resetDiary(telegramId) {
        return this.diaryService.resetDiary(telegramId);
    }
    async removeFromDiary(entryId) {
        return this.diaryService.removeFromDiary(parseInt(entryId));
    }
    async addBackToDiary(entryId) {
        return this.diaryService.addBackToDiary(parseInt(entryId));
    }
};
exports.DiaryController = DiaryController;
__decorate([
    (0, common_1.Post)('add-to-diary'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({
        summary: 'Добавить запись в дневник',
        description: 'Добавляет блюдо в дневник пользователя (isInDiary: true). Вызывается когда пользователь выбрал кнопку "Добавить в дневник".',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Запись успешно добавлена в дневник',
        type: food_entry_response_dto_1.FoodEntryResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Некорректные данные в запросе',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [add_food_entry_dto_1.AddFoodEntryDto]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "addFoodEntry", null);
__decorate([
    (0, common_1.Post)('continue'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({
        summary: 'Добавить запись только в историю',
        description: 'Добавляет блюдо только в историю, БЕЗ добавления в дневник (isInDiary: false). Вызывается когда пользователь выбрал кнопку "Продолжить".',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Запись успешно добавлена в историю',
        type: food_entry_response_dto_1.FoodEntryResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Некорректные данные в запросе',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [add_food_entry_dto_1.AddFoodEntryDto]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "addToHistoryOnly", null);
__decorate([
    (0, common_1.Get)(':telegramId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить текущий дневник',
        description: 'Возвращает все записи текущего дневника пользователя (isInDiary: true)',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Список записей в дневнике',
        type: [food_entry_response_dto_1.FoodEntryResponseDto],
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "getDiary", null);
__decorate([
    (0, common_1.Get)(':telegramId/by-type'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить дневник по типу приема пищи',
        description: 'Возвращает записи дневника отфильтрованные по типу приема пищи',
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
        description: 'Отфильтрованный список записей',
        type: [food_entry_response_dto_1.FoodEntryResponseDto],
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Query)('mealType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "getDiaryByMealType", null);
__decorate([
    (0, common_1.Get)(':telegramId/stats'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить статистику дневника',
        description: 'Возвращает суммарные данные по калориям и БЖУ для текущего дневника',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Статистика дневника',
        schema: {
            example: {
                totalCalories: 450,
                totalProtein: 18,
                totalFat: 13,
                totalCarbs: 65,
                mealCount: 2,
            },
        },
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "getDiaryStats", null);
__decorate([
    (0, common_1.Post)(':telegramId/reset'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Очистить дневник',
        description: 'Перемещает все записи из дневника в историю (isInDiary: false). Используется для начала нового периода.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Дневник успешно очищен',
        schema: {
            example: {
                resetCount: 5,
            },
        },
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "resetDiary", null);
__decorate([
    (0, common_1.Post)(':telegramId/remove/:entryId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Удалить запись из дневника',
        description: 'Удаляет конкретную запись из дневника, но оставляет её в истории',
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
        description: 'Запись удалена из дневника',
        type: food_entry_response_dto_1.FoodEntryResponseDto,
    }),
    __param(0, (0, common_1.Param)('entryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "removeFromDiary", null);
__decorate([
    (0, common_1.Post)(':telegramId/restore/:entryId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Восстановить запись в дневнике',
        description: 'Добавляет запись обратно в дневник (isInDiary: true)',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, swagger_1.ApiParam)({
        name: 'entryId',
        description: 'ID записи для восстановления',
        example: 1,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Запись восстановлена в дневнике',
        type: food_entry_response_dto_1.FoodEntryResponseDto,
    }),
    __param(0, (0, common_1.Param)('entryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DiaryController.prototype, "addBackToDiary", null);
exports.DiaryController = DiaryController = __decorate([
    (0, swagger_1.ApiTags)('diary'),
    (0, common_1.Controller)('diary'),
    __metadata("design:paramtypes", [diary_service_1.DiaryService])
], DiaryController);
//# sourceMappingURL=diary.controller.js.map