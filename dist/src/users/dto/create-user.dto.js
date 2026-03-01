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
exports.CreateUserDto = exports.GoalEnum = exports.GenderEnum = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "\u041C";
    GenderEnum["FEMALE"] = "\u0416";
})(GenderEnum || (exports.GenderEnum = GenderEnum = {}));
var GoalEnum;
(function (GoalEnum) {
    GoalEnum["WEIGHT_LOSS"] = "\u041F\u043E\u0445\u0443\u0434\u0435\u043D\u0438\u0435";
    GoalEnum["MAINTENANCE"] = "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430";
    GoalEnum["MUSCLE_GAIN"] = "\u041D\u0430\u0431\u043E\u0440";
})(GoalEnum || (exports.GoalEnum = GoalEnum = {}));
class CreateUserDto {
    telegramId;
    age;
    height;
    weight;
    gender;
    goal;
    activity;
    timeZone;
    mode;
    usedReferralCode;
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456789',
        description: 'Telegram ID пользователя',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 30,
        description: 'Возраст пользователя (число)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateUserDto.prototype, "age", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 180,
        description: 'Рост в сантиметрах',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateUserDto.prototype, "height", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 75,
        description: 'Вес в килограммах',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateUserDto.prototype, "weight", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'М',
        description: 'Пол (М или Ж)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "gender", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Похудение',
        description: 'Цель (Похудение, Поддержка, Набор)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "goal", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Средняя активность',
        description: 'Уровень активности (Минимальная активность, Лёгкая активность, Средняя активность, Высокая активность)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "activity", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'UTC+2',
        description: 'Временная зона (например UTC+2, UTC+3, UTC-5)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "timeZone", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'test',
        description: 'Режим работы (test - gpt-4o-mini, deployment - gpt-5)',
        enum: ['test', 'deployment'],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "mode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '12345678',
        description: 'Использованный реферальный код (8-значный код цифр)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "usedReferralCode", void 0);
//# sourceMappingURL=create-user.dto.js.map