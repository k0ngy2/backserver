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
exports.CreateUserResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateUserResponseDto {
    id;
    telegramId;
    age;
    height;
    weight;
    gender;
    goal;
    activity;
    targetCalories;
}
exports.CreateUserResponseDto = CreateUserResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'ID пользователя',
    }),
    __metadata("design:type", Number)
], CreateUserResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789',
        description: 'Telegram ID пользователя',
    }),
    __metadata("design:type", String)
], CreateUserResponseDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 30,
        description: 'Возраст пользователя',
    }),
    __metadata("design:type", Number)
], CreateUserResponseDto.prototype, "age", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 180,
        description: 'Рост в сантиметрах',
    }),
    __metadata("design:type", Number)
], CreateUserResponseDto.prototype, "height", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 75,
        description: 'Вес в килограммах',
    }),
    __metadata("design:type", Number)
], CreateUserResponseDto.prototype, "weight", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'М',
        description: 'Пол',
    }),
    __metadata("design:type", String)
], CreateUserResponseDto.prototype, "gender", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Похудение',
        description: 'Цель',
    }),
    __metadata("design:type", String)
], CreateUserResponseDto.prototype, "goal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Средняя активность',
        description: 'Уровень активности',
    }),
    __metadata("design:type", String)
], CreateUserResponseDto.prototype, "activity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1800,
        description: 'Целевое количество калорий в день',
    }),
    __metadata("design:type", Number)
], CreateUserResponseDto.prototype, "targetCalories", void 0);
//# sourceMappingURL=create-user-response.dto.js.map