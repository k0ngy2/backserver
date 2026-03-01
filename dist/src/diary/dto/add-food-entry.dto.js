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
exports.AddFoodEntryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const nutrition_dto_1 = require("./nutrition.dto");
class AddFoodEntryDto {
    telegramId;
    mealName;
    nutrition;
    mealType;
}
exports.AddFoodEntryDto = AddFoodEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Telegram ID пользователя',
        example: '123456789',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddFoodEntryDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Название блюда',
        example: 'Борщ со сметаной',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddFoodEntryDto.prototype, "mealName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Питательные вещества (на 100г и полное блюдо)',
        type: nutrition_dto_1.NutritionDto,
        example: {
            per_100g: {
                calories: 250,
                protein: 10,
                fat: 8,
                carbs: 30,
            },
            total: {
                calories: 1000,
                protein: 40,
                fat: 32,
                carbs: 120,
            },
        },
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => nutrition_dto_1.NutritionDto),
    __metadata("design:type", nutrition_dto_1.NutritionDto)
], AddFoodEntryDto.prototype, "nutrition", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Тип приема пищи',
        enum: ['Завтрак', 'Обед', 'Ужин', 'Перекус'],
        example: 'Обед',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddFoodEntryDto.prototype, "mealType", void 0);
//# sourceMappingURL=add-food-entry.dto.js.map