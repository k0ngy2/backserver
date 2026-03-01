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
exports.ReferralResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ReferralResponseDto {
    telegramId;
    referralCode;
    usedReferralCode;
    referralsCount;
    paymentsCount;
    bonusAccrued;
}
exports.ReferralResponseDto = ReferralResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '111111111',
        description: 'Telegram ID пользователя',
    }),
    __metadata("design:type", String)
], ReferralResponseDto.prototype, "telegramId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '87654321',
        description: '8-значный реферальный код пользователя',
    }),
    __metadata("design:type", String)
], ReferralResponseDto.prototype, "referralCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '12345678',
        description: 'Реферальный код приглашателя (может быть пустым)',
    }),
    __metadata("design:type", String)
], ReferralResponseDto.prototype, "usedReferralCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 5,
        description: 'Количество приглашенных пользователей',
    }),
    __metadata("design:type", Number)
], ReferralResponseDto.prototype, "referralsCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 2,
        description: 'Количество платежей от приглашенных пользователей',
    }),
    __metadata("design:type", Number)
], ReferralResponseDto.prototype, "paymentsCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 150.5,
        description: 'Общая сумма начисленных бонусов',
    }),
    __metadata("design:type", Number)
], ReferralResponseDto.prototype, "bonusAccrued", void 0);
//# sourceMappingURL=referral-response.dto.js.map