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
exports.ProgressController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const progress_service_1 = require("./progress.service");
const progress_dto_1 = require("./dto/progress.dto");
const add_macronutrients_dto_1 = require("./dto/add-macronutrients.dto");
let ProgressController = class ProgressController {
    progressService;
    constructor(progressService) {
        this.progressService = progressService;
    }
    async getProgress(telegramId) {
        return await this.progressService.findByTelegramId(telegramId);
    }
    async updateGoal(telegramId, updateGoalDto) {
        return await this.progressService.updateGoal(telegramId, updateGoalDto.goal);
    }
    async updateProgress(telegramId, progressDto) {
        return await this.progressService.updateProgress(telegramId, progressDto);
    }
    async getMacronutrients(telegramId) {
        return await this.progressService.calculateTargetMacronutrients(telegramId);
    }
    async addMacronutrients(telegramId, addMacronutrientsDto) {
        return await this.progressService.addMacronutrients(telegramId, addMacronutrientsDto);
    }
};
exports.ProgressController = ProgressController;
__decorate([
    (0, common_1.Get)(':telegramId'),
    (0, swagger_1.ApiOperation)({ summary: 'Получить прогресс по Telegram ID' }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Прогресс найден',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Прогресс не найден',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProgressController.prototype, "getProgress", null);
__decorate([
    (0, common_1.Patch)(':telegramId/goal'),
    (0, swagger_1.ApiOperation)({ summary: 'Обновить цель пользователя и пересчитать калории' }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiBody)({ type: progress_dto_1.UpdateProgressGoalDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Цель успешно обновлена и калории пересчитаны',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, progress_dto_1.UpdateProgressGoalDto]),
    __metadata("design:returntype", Promise)
], ProgressController.prototype, "updateGoal", null);
__decorate([
    (0, common_1.Patch)(':telegramId'),
    (0, swagger_1.ApiOperation)({ summary: 'Обновить прогресс пользователя' }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiBody)({ type: progress_dto_1.ProgressDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Прогресс успешно обновлен',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProgressController.prototype, "updateProgress", null);
__decorate([
    (0, common_1.Get)(':telegramId/macronutrients'),
    (0, swagger_1.ApiOperation)({ summary: 'Получить целевые БЖУ пользователя' }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'БЖУ найдены',
        schema: {
            example: {
                protein: 150,
                fat: 65,
                carbs: 200,
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProgressController.prototype, "getMacronutrients", null);
__decorate([
    (0, common_1.Post)(':telegramId/add-macronutrients'),
    (0, swagger_1.ApiOperation)({
        summary: 'Добавить/инкрементировать БЖУ и калории пользователя',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiBody)({ type: add_macronutrients_dto_1.AddMacronutrientsDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'БЖУ успешно добавлены',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Прогресс пользователя не найден',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProgressController.prototype, "addMacronutrients", null);
exports.ProgressController = ProgressController = __decorate([
    (0, common_1.Controller)('progress'),
    (0, swagger_1.ApiTags)('progress'),
    __metadata("design:paramtypes", [progress_service_1.ProgressService])
], ProgressController);
//# sourceMappingURL=progress.controller.js.map