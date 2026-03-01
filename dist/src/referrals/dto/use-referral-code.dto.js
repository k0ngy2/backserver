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
exports.UseReferralCodeDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class UseReferralCodeDto {
    newUserTelegramId;
    referralCode;
}
exports.UseReferralCodeDto = UseReferralCodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '987654321',
        description: 'Telegram ID нового пользователя',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UseReferralCodeDto.prototype, "newUserTelegramId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '87654321',
        description: '8-значный реферальный код приглашателя',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UseReferralCodeDto.prototype, "referralCode", void 0);
//# sourceMappingURL=use-referral-code.dto.js.map