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
exports.ReferralsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ReferralsService = class ReferralsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    generateReferralCode() {
        const code = Math.floor(10000000 + Math.random() * 90000000);
        return code.toString();
    }
    async getReferralStats(telegramId) {
        const referralStats = await this.prisma.referralStats.findUnique({
            where: { telegramId },
        });
        if (!referralStats) {
            throw new Error('User not found');
        }
        return {
            telegramId: referralStats.telegramId,
            referralCode: referralStats.referralCode,
            usedReferralCode: referralStats.usedReferralCode || undefined,
            referralsCount: referralStats.referralsCount,
            paymentsCount: referralStats.paymentsCount,
            bonusAccrued: referralStats.bonusAccrued,
        };
    }
    async createReferralStatsForUser(telegramId, referralCode, usedReferralCode) {
        await this.prisma.referralStats.create({
            data: {
                telegramId,
                referralCode,
                usedReferralCode: usedReferralCode || null,
                referralsCount: 0,
                paymentsCount: 0,
                bonusAccrued: 0,
            },
        });
    }
    async generateReferralCodeUnique() {
        let code = this.generateReferralCode();
        let attempts = 0;
        const maxAttempts = 10;
        while (attempts < maxAttempts) {
            const existing = await this.prisma.referralStats.findUnique({
                where: { referralCode: code },
            });
            if (!existing) {
                return code;
            }
            code = this.generateReferralCode();
            attempts++;
        }
        throw new Error('Failed to generate unique referral code');
    }
    async useReferralCode(newUserTelegramId, referralCode) {
        try {
            const referrer = await this.prisma.referralStats.findUnique({
                where: { referralCode },
            });
            if (referrer) {
                await this.prisma.referralStats.update({
                    where: { telegramId: newUserTelegramId },
                    data: { usedReferralCode: referralCode },
                });
                await this.prisma.referralStats.update({
                    where: { telegramId: referrer.telegramId },
                    data: {
                        referralsCount: {
                            increment: 1,
                        },
                    },
                });
            }
            else {
                await this.prisma.referralStats.update({
                    where: { telegramId: newUserTelegramId },
                    data: { usedReferralCode: referralCode },
                });
            }
        }
        catch (error) {
            console.error('Error using referral code:', error);
        }
    }
    async incrementPaymentCount(telegramId) {
        try {
            const userStats = await this.prisma.referralStats.findUnique({
                where: { telegramId },
            });
            if (!userStats || !userStats.usedReferralCode) {
                return;
            }
            const referrer = await this.prisma.referralStats.findUnique({
                where: { referralCode: userStats.usedReferralCode },
            });
            if (referrer) {
                await this.prisma.referralStats.update({
                    where: { telegramId: referrer.telegramId },
                    data: {
                        paymentsCount: {
                            increment: 1,
                        },
                    },
                });
            }
        }
        catch (error) {
            console.error('Error incrementing payment count:', error);
        }
    }
    async addBonus(telegramId, amount) {
        try {
            const userStats = await this.prisma.referralStats.findUnique({
                where: { telegramId },
            });
            if (!userStats || !userStats.usedReferralCode) {
                return;
            }
            const referrer = await this.prisma.referralStats.findUnique({
                where: { referralCode: userStats.usedReferralCode },
            });
            if (referrer) {
                await this.prisma.referralStats.update({
                    where: { telegramId: referrer.telegramId },
                    data: {
                        bonusAccrued: {
                            increment: amount,
                        },
                    },
                });
            }
        }
        catch (error) {
            console.error('Error adding bonus:', error);
        }
    }
    async getReferrals(telegramId) {
        try {
            const userStats = await this.prisma.referralStats.findUnique({
                where: { telegramId },
            });
            if (!userStats) {
                return [];
            }
            const referrals = await this.prisma.referralStats.findMany({
                where: { usedReferralCode: userStats.referralCode },
                select: {
                    telegramId: true,
                    referralCode: true,
                    usedReferralCode: true,
                    referralsCount: true,
                    paymentsCount: true,
                    bonusAccrued: true,
                },
            });
            return referrals;
        }
        catch (error) {
            console.error('Error getting referrals:', error);
            return [];
        }
    }
};
exports.ReferralsService = ReferralsService;
exports.ReferralsService = ReferralsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReferralsService);
//# sourceMappingURL=referrals.service.js.map