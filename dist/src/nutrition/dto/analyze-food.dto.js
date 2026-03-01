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
exports.AnalyzeFoodResponseDto = exports.IngredientDto = exports.NutritionPerServingDto = exports.AnalyzeFoodDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AnalyzeFoodDto {
    imageUrl;
    text;
}
exports.AnalyzeFoodDto = AnalyzeFoodDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'https://example.com/food.jpg',
        description: 'HTTPS URL изображения продукта',
    }),
    __metadata("design:type", String)
], AnalyzeFoodDto.prototype, "imageUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Паста с томатным соусом и курицей',
        description: 'Текстовое описание продукта',
    }),
    __metadata("design:type", String)
], AnalyzeFoodDto.prototype, "text", void 0);
class NutritionPerServingDto {
    calories;
    protein;
    fat;
    carbs;
}
exports.NutritionPerServingDto = NutritionPerServingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 150, description: 'Калории' }),
    __metadata("design:type", Number)
], NutritionPerServingDto.prototype, "calories", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10, description: 'Белки (гр)' }),
    __metadata("design:type", Number)
], NutritionPerServingDto.prototype, "protein", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, description: 'Жиры (гр)' }),
    __metadata("design:type", Number)
], NutritionPerServingDto.prototype, "fat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 20, description: 'Углеводы (гр)' }),
    __metadata("design:type", Number)
], NutritionPerServingDto.prototype, "carbs", void 0);
class IngredientDto {
    name;
    amount_g;
}
exports.IngredientDto = IngredientDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Помидоры', description: 'Название ингредиента' }),
    __metadata("design:type", String)
], IngredientDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 150, description: 'Количество в граммах' }),
    __metadata("design:type", Number)
], IngredientDto.prototype, "amount_g", void 0);
class AnalyzeFoodResponseDto {
    dish;
    ingredients;
    estimated_weight_g;
    nutrition;
    error;
}
exports.AnalyzeFoodResponseDto = AnalyzeFoodResponseDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Паста с томатным соусом',
        description: 'Название блюда',
    }),
    __metadata("design:type", String)
], AnalyzeFoodResponseDto.prototype, "dish", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: [IngredientDto],
        description: 'Список ингредиентов',
    }),
    __metadata("design:type", Array)
], AnalyzeFoodResponseDto.prototype, "ingredients", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 250,
        description: 'Примерный вес блюда в граммах',
    }),
    __metadata("design:type", Number)
], AnalyzeFoodResponseDto.prototype, "estimated_weight_g", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Пищевая ценность на 100г и в целом',
        example: {
            per_100g: {
                calories: 150,
                protein: 10,
                fat: 5,
                carbs: 20,
            },
            total: {
                calories: 375,
                protein: 25,
                fat: 12.5,
                carbs: 50,
            },
        },
    }),
    __metadata("design:type", Object)
], AnalyzeFoodResponseDto.prototype, "nutrition", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: false,
        description: 'Флаг ошибки при анализе',
    }),
    __metadata("design:type", Boolean)
], AnalyzeFoodResponseDto.prototype, "error", void 0);
//# sourceMappingURL=analyze-food.dto.js.map