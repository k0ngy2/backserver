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
exports.ProfileController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const profile_service_1 = require("./profile.service");
const update_profile_dto_1 = require("./dto/update-profile.dto");
let ProfileController = class ProfileController {
    profileService;
    constructor(profileService) {
        this.profileService = profileService;
    }
    async getProfile(telegramId) {
        return await this.profileService.getProfile(telegramId);
    }
    async updateProfile(telegramId, updateProfileDto) {
        return await this.profileService.updateProfile(telegramId, updateProfileDto);
    }
};
exports.ProfileController = ProfileController;
__decorate([
    (0, common_1.Get)(':telegramId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить полный профиль пользователя',
        description: 'Возвращает все данные пользователя (User + Progress + будущие таблицы) по Telegram ID',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Профиль пользователя найден',
        schema: {
            example: {
                user: {
                    id: 1,
                    telegramId: '123456789',
                    age: 25,
                    height: 180,
                    weight: 75,
                    gender: 'М',
                    goal: 'Поддержка',
                    activity: 'Средняя активность',
                    timeZone: 'UTC+2',
                },
                progress: {
                    id: 1,
                    telegramId: '123456789',
                    targetCalories: 2000,
                    gainedCalories: 1500,
                    targetProtein: 150,
                    targetFat: 65,
                    targetCarbs: 200,
                    gainedProtein: 120,
                    gainedFat: 50,
                    gainedCarbs: 180,
                },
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
], ProfileController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Patch)(':telegramId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Обновить профиль пользователя',
        description: 'Обновляет данные пользователя (age, height, weight, gender, goal, activity, timeZone). Если изменяются данные влияющие на калории, они автоматически пересчитываются.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
    }),
    (0, swagger_1.ApiBody)({
        type: update_profile_dto_1.UpdateProfileDto,
        description: 'Поля для обновления (все опциональны)',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Профиль успешно обновлен',
        schema: {
            example: {
                id: 1,
                telegramId: '123456789',
                age: 26,
                height: 182,
                weight: 73,
                gender: 'М',
                goal: 'Похудение',
                activity: 'Высокая активность',
                timeZone: 'UTC+3',
                progress: {
                    id: 1,
                    telegramId: '123456789',
                    targetCalories: 1800,
                    gainedCalories: 0,
                    targetProtein: 160,
                    targetFat: 60,
                    targetCarbs: 180,
                    gainedProtein: 0,
                    gainedFat: 0,
                    gainedCarbs: 0,
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_profile_dto_1.UpdateProfileDto]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "updateProfile", null);
exports.ProfileController = ProfileController = __decorate([
    (0, common_1.Controller)('profile'),
    (0, swagger_1.ApiTags)('profile'),
    __metadata("design:paramtypes", [profile_service_1.ProfileService])
], ProfileController);
//# sourceMappingURL=profile.controller.js.map