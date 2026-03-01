import { ReferralsService } from './referrals.service';
import { ReferralResponseDto } from './dto/referral-response.dto';
import { UseReferralCodeDto } from './dto/use-referral-code.dto';
import { RecordPaymentDto } from './dto/record-payment.dto';
import { AddBonusDto } from './dto/add-bonus.dto';
export declare class ReferralsController {
    private readonly referralsService;
    constructor(referralsService: ReferralsService);
    getReferralStats(telegramId: string): Promise<ReferralResponseDto>;
    useReferralCode(body: UseReferralCodeDto): Promise<{
        message: string;
    }>;
    recordPayment(body: RecordPaymentDto): Promise<{
        message: string;
    }>;
    addBonus(body: AddBonusDto): Promise<{
        message: string;
    }>;
    getMyReferrals(telegramId: string): Promise<any[]>;
}
