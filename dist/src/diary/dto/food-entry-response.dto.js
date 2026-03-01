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
exports.FoodEntryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const nutrition_dto_1 = require("./nutrition.dto");
class FoodEntryResponseDto {
    id;
    telegramId;
    timestamp;
    mealName;
    nutrition;
    mealType;
    isInDiary;
    isInChart;
}
exports.FoodEntryResponseDto = FoodEntryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Уникальный ID записи',
        example: 1,
    }),
    __metadata("design:type", Number)
], FoodEntryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    __metadata("design:type", String)
], FoodEntryResponseDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Время добавления записи',
        example: '2026-02-22T10:30:00Z',
    }),
    __metadata("design:type", Date)
], FoodEntryResponseDto.prototype, "timestamp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Название блюда',
        example: 'Борщ со сметаной',
    }),
    __metadata("design:type", String)
], FoodEntryResponseDto.prototype, "mealName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Питательные вещества (на 100г и полное блюдо)',
        type: nutrition_dto_1.NutritionDto,
    }),
    __metadata("design:type", nutrition_dto_1.NutritionDto)
], FoodEntryResponseDto.prototype, "nutrition", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Тип приема пищи',
        example: 'Обед',
    }),
    __metadata("design:type", String)
], FoodEntryResponseDto.prototype, "mealType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Находится ли в текущем дневнике',
        example: true,
    }),
    __metadata("design:type", Boolean)
], FoodEntryResponseDto.prototype, "isInDiary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Отображается ли в графике питание',
        example: true,
    }),
    __metadata("design:type", Boolean)
], FoodEntryResponseDto.prototype, "isInChart", void 0);
//# sourceMappingURL=food-entry-response.dto.js.map