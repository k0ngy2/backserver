import { PrismaService } from '../prisma/prisma.service';
import { ReferralResponseDto } from './dto/referral-response.dto';
export declare class ReferralsService {
    private prisma;
    constructor(prisma: PrismaService);
    private generateReferralCode;
    getReferralStats(telegramId: string): Promise<ReferralResponseDto>;
    createReferralStatsForUser(telegramId: string, referralCode: string, usedReferralCode?: string): Promise<void>;
    generateReferralCodeUnique(): Promise<string>;
    useReferralCode(newUserTelegramId: string, referralCode: string): Promise<void>;
    incrementPaymentCount(telegramId: string): Promise<void>;
    addBonus(telegramId: string, amount: number): Promise<void>;
    getReferrals(telegramId: string): Promise<any[]>;
}
