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
exports.AddMacronutrientsDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class AddMacronutrientsDto {
    telegramId;
    calories;
    protein;
    fat;
    carbs;
}
exports.AddMacronutrientsDto = AddMacronutrientsDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789',
        description: 'Telegram ID пользователя',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddMacronutrientsDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 500,
        description: 'Количество калорий для добавления',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AddMacronutrientsDto.prototype, "calories", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 60,
        description: 'Количество белков для добавления (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AddMacronutrientsDto.prototype, "protein", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 30,
        description: 'Количество жиров для добавления (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AddMacronutrientsDto.prototype, "fat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 100,
        description: 'Количество углеводов для добавления (гр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AddMacronutrientsDto.prototype, "carbs", void 0);
//# sourceMappingURL=add-macronutrients.dto.js.map