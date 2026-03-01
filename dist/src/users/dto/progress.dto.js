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
exports.UpdateProgressGoalDto = exports.ProgressDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class ProgressDto {
    telegramId;
    targetCalories;
    gainedCalories;
    targetProtein;
    targetFat;
    targetCarbs;
    gainedProtein;
    gainedFat;
    gainedCarbs;
}
exports.ProgressDto = ProgressDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789',
        description: 'Telegram ID пользователя',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProgressDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 2000,
        description: 'Целевое количество калорий в день',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "targetCalories", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 500,
        description: 'Полученные калории в день',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "gainedCalories", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 150,
        description: 'Целевое количество белков в день (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "targetProtein", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 65,
        description: 'Целевое количество жиров в день (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "targetFat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 200,
        description: 'Целевое количество углеводов в день (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "targetCarbs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 60,
        description: 'Полученные белки в день (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "gainedProtein", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 30,
        description: 'Полученные жиры в день (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "gainedFat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 100,
        description: 'Полученные углеводы в день (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProgressDto.prototype, "gainedCarbs", void 0);
class UpdateProgressGoalDto {
    goal;
}
exports.UpdateProgressGoalDto = UpdateProgressGoalDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Похудение',
        description: 'Цель (Похудение, Поддержка, Набор)',
        enum: ['Похудение', 'Поддержка', 'Набор'],
    }),
    (0, class_validator_1.IsEnum)(['Похудение', 'Поддержка', 'Набор']),
    __metadata("design:type", String)
], UpdateProgressGoalDto.prototype, "goal", void 0);
//# sourceMappingURL=progress.dto.js.map