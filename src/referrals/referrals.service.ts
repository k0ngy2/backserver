import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ReferralResponseDto } from './dto/referral-response.dto';

@Injectable()
export class ReferralsService {
  constructor(private prisma: PrismaService) {}

  /**
   * Генерирует 8-значный реферальный код из цифр
   */
  private generateReferralCode(): string {
    const code = Math.floor(10000000 + Math.random() * 90000000);
    return code.toString();
  }

  /**
   * Получить статистику рефералов пользователя
   */
  async getReferralStats(telegramId: string): Promise<ReferralResponseDto> {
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

  /**
   * Создать рефератную статистику при регистрации пользователя с кодом
   */
  async createReferralStatsForUser(
    telegramId: string,
    referralCode: string,
    usedReferralCode?: string,
  ): Promise<void> {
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

  /**
   * Генерировать реферальный код
   */
  async generateReferralCodeUnique(): Promise<string> {
    let code = this.generateReferralCode();
    let attempts = 0;
    const maxAttempts = 10;

    // Генерируем код пока не получим уникальный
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

  /**
   * Использовать реферальный код при регистрации (может быть невалидным кодом)
   */
  async useReferralCode(
    newUserTelegramId: string,
    referralCode: string,
  ): Promise<void> {
    try {
      // Проверить существует ли реферальный код
      const referrer = await this.prisma.referralStats.findUnique({
        where: { referralCode },
      });

      if (referrer) {
        // Установить использованный код для нового пользователя
        await this.prisma.referralStats.update({
          where: { telegramId: newUserTelegramId },
          data: { usedReferralCode: referralCode },
        });

        // Увеличить счетчик использованиий реферального кода
        await this.prisma.referralStats.update({
          where: { telegramId: referrer.telegramId },
          data: {
            referralsCount: {
              increment: 1,
            },
          },
        });
      } else {
        // Если кода нет, просто сохраняем его в usedReferralCode (может быть невалидным)
        await this.prisma.referralStats.update({
          where: { telegramId: newUserTelegramId },
          data: { usedReferralCode: referralCode },
        });
      }
    } catch (error) {
      // Если ошибка, просто логируем и продолжаем - не должно быть ошибок
      console.error('Error using referral code:', error);
    }
  }

  /**
   * Увеличить счетчик платежей по реферальному коду пользователя
   */
  async incrementPaymentCount(telegramId: string): Promise<void> {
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
    } catch (error) {
      console.error('Error incrementing payment count:', error);
    }
  }

  /**
   * Добавить бонусы рефереру пользователя
   */
  async addBonus(telegramId: string, amount: number): Promise<void> {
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
    } catch (error) {
      console.error('Error adding bonus:', error);
    }
  }

  /**
   * Получить список рефереров (пользователей, которые использовали наш реф код)
   */
  async getReferrals(telegramId: string): Promise<any[]> {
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
    } catch (error) {
      console.error('Error getting referrals:', error);
      return [];
    }
  }
}
