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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferralsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const referrals_service_1 = require("./referrals.service");
const referral_response_dto_1 = require("./dto/referral-response.dto");
const use_referral_code_dto_1 = require("./dto/use-referral-code.dto");
const record_payment_dto_1 = require("./dto/record-payment.dto");
const add_bonus_dto_1 = require("./dto/add-bonus.dto");
let ReferralsController = class ReferralsController {
    referralsService;
    constructor(referralsService) {
        this.referralsService = referralsService;
    }
    async getReferralStats(telegramId) {
        return this.referralsService.getReferralStats(telegramId);
    }
    async useReferralCode(body) {
        await this.referralsService.useReferralCode(body.newUserTelegramId, body.referralCode);
        return { message: 'Referral code applied successfully' };
    }
    async recordPayment(body) {
        await this.referralsService.incrementPaymentCount(body.telegramId);
        return { message: 'Payment recorded successfully' };
    }
    async addBonus(body) {
        await this.referralsService.addBonus(body.telegramId, body.amount);
        return { message: 'Bonus added successfully' };
    }
    async getMyReferrals(telegramId) {
        return this.referralsService.getReferrals(telegramId);
    }
};
exports.ReferralsController = ReferralsController;
__decorate([
    (0, common_1.Get)(':telegramId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить статистику рефералов пользователя',
        description: 'Возвращает информацию о реферальных кодах, количестве приглашенных, платежах и начисленных бонусах',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя',
        example: '111111111',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Статистика рефералов успешно получена',
        type: referral_response_dto_1.ReferralResponseDto,
        example: {
            telegramId: '111111111',
            referralCode: '87654321',
            usedReferralCode: '12345678',
            referralsCount: 5,
            paymentsCount: 2,
            bonusAccrued: 150.5,
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ReferralsController.prototype, "getReferralStats", null);
__decorate([
    (0, common_1.Post)('use-code'),
    (0, swagger_1.ApiOperation)({
        summary: 'Применить реферальный код для пользователя',
        description: 'Связывает новго пользователя с референом через его код. Увеличивает счетчик приглашенных у владельца кода.',
    }),
    (0, swagger_1.ApiBody)({
        type: use_referral_code_dto_1.UseReferralCodeDto,
        examples: {
            example: {
                value: {
                    newUserTelegramId: '987654321',
                    referralCode: '87654321',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Реферальный код успешно применен',
        schema: {
            example: {
                message: 'Referral code applied successfully',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Невалидные данные',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [use_referral_code_dto_1.UseReferralCodeDto]),
    __metadata("design:returntype", Promise)
], ReferralsController.prototype, "useReferralCode", null);
__decorate([
    (0, common_1.Post)('payment'),
    (0, swagger_1.ApiOperation)({
        summary: 'Зафиксировать платеж пользователя',
        description: 'Увеличивает счетчик платежей у рефере пользователя на 1. Вызывается после того как пользователь сделал платеж.',
    }),
    (0, swagger_1.ApiBody)({
        type: record_payment_dto_1.RecordPaymentDto,
        examples: {
            example: {
                value: {
                    telegramId: '987654321',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Платеж успешно зафиксирован',
        schema: {
            example: {
                message: 'Payment recorded successfully',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [record_payment_dto_1.RecordPaymentDto]),
    __metadata("design:returntype", Promise)
], ReferralsController.prototype, "recordPayment", null);
__decorate([
    (0, common_1.Post)('bonus'),
    (0, swagger_1.ApiOperation)({
        summary: 'Начислить бонусы рефереру пользователя',
        description: 'Добавляет бонусы рефереру пользователя. Бонусы начисляются владельцу кода, который использовал данный пользователь при регистрации.',
    }),
    (0, swagger_1.ApiBody)({
        type: add_bonus_dto_1.AddBonusDto,
        examples: {
            example: {
                value: {
                    telegramId: '987654321',
                    amount: 100.5,
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Бонусы успешно начислены',
        schema: {
            example: {
                message: 'Bonus added successfully',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [add_bonus_dto_1.AddBonusDto]),
    __metadata("design:returntype", Promise)
], ReferralsController.prototype, "addBonus", null);
__decorate([
    (0, common_1.Get)(':telegramId/my-referrals'),
    (0, swagger_1.ApiOperation)({
        summary: 'Получить список приглашенных пользователей',
        description: 'Возвращает список всех пользователей, которые зарегистрировались по реферальному коду данного пользователя.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'telegramId',
        type: String,
        description: 'Telegram ID пользователя (владельца реферального кода)',
        example: '111111111',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Список приглашенных пользователей успешно получен',
        schema: {
            example: [
                {
                    telegramId: '987654321',
                    referralCode: '99999999',
                    usedReferralCode: '87654321',
                    referralsCount: 0,
                    paymentsCount: 1,
                    bonusAccrued: 25.5,
                },
                {
                    telegramId: '555666777',
                    referralCode: '88888888',
                    usedReferralCode: '87654321',
                    referralsCount: 1,
                    paymentsCount: 2,
                    bonusAccrued: 50.0,
                },
            ],
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Пользователь не найден',
    }),
    __param(0, (0, common_1.Param)('telegramId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ReferralsController.prototype, "getMyReferrals", null);
exports.ReferralsController = ReferralsController = __decorate([
    (0, common_1.Controller)('referrals'),
    (0, swagger_1.ApiTags)('referrals'),
    __metadata("design:paramtypes", [referrals_service_1.ReferralsService])
], ReferralsController);
//# sourceMappingURL=referrals.controller.js.map