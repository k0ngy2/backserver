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
exports.NutritionDto = exports.NutritionValuesDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class NutritionValuesDto {
    calories;
    protein;
    fat;
    carbs;
}
exports.NutritionValuesDto = NutritionValuesDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Килокалории',
        example: 250,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NutritionValuesDto.prototype, "calories", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Белки (граммы)',
        example: 10,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NutritionValuesDto.prototype, "protein", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Жиры (граммы)',
        example: 8,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NutritionValuesDto.prototype, "fat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Углеводы (граммы)',
        example: 30,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NutritionValuesDto.prototype, "carbs", void 0);
class NutritionDto {
    per_100g;
    total;
}
exports.NutritionDto = NutritionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Питательные вещества на 100 грамм',
        type: NutritionValuesDto,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NutritionValuesDto),
    __metadata("design:type", NutritionValuesDto)
], NutritionDto.prototype, "per_100g", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Полные потребления питательных веществ для блюда',
        type: NutritionValuesDto,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NutritionValuesDto),
    __metadata("design:type", NutritionValuesDto)
], NutritionDto.prototype, "total", void 0);
//# sourceMappingURL=nutrition.dto.js.map