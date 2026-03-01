import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { ReferralsService } from './referrals.service';
import { ReferralResponseDto } from './dto/referral-response.dto';
import { UseReferralCodeDto } from './dto/use-referral-code.dto';
import { RecordPaymentDto } from './dto/record-payment.dto';
import { AddBonusDto } from './dto/add-bonus.dto';

@Controller('referrals')
@ApiTags('referrals')
export class ReferralsController {
  constructor(private readonly referralsService: ReferralsService) {}

  /**
   * GET /referrals/:telegramId - Получить статистику рефералов пользователя
   */
  @Get(':telegramId')
  @ApiOperation({
    summary: 'Получить статистику рефералов пользователя',
    description:
      'Возвращает информацию о реферальных кодах, количестве приглашенных, платежах и начисленных бонусах',
  })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
    example: '111111111',
  })
  @ApiResponse({
    status: 200,
    description: 'Статистика рефералов успешно получена',
    type: ReferralResponseDto,
    example: {
      telegramId: '111111111',
      referralCode: '87654321',
      usedReferralCode: '12345678',
      referralsCount: 5,
      paymentsCount: 2,
      bonusAccrued: 150.5,
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async getReferralStats(
    @Param('telegramId') telegramId: string,
  ): Promise<ReferralResponseDto> {
    return this.referralsService.getReferralStats(telegramId);
  }

  /**
   * POST /referrals/use-code - Применить реферальный код при регистрации
   */
  @Post('use-code')
  @ApiOperation({
    summary: 'Применить реферальный код для пользователя',
    description:
      'Связывает новго пользователя с референом через его код. Увеличивает счетчик приглашенных у владельца кода.',
  })
  @ApiBody({
    type: UseReferralCodeDto,
    examples: {
      example: {
        value: {
          newUserTelegramId: '987654321',
          referralCode: '87654321',
        } as UseReferralCodeDto,
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Реферальный код успешно применен',
    schema: {
      example: {
        message: 'Referral code applied successfully',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Невалидные данные',
  })
  async useReferralCode(@Body() body: UseReferralCodeDto): Promise<{
    message: string;
  }> {
    await this.referralsService.useReferralCode(
      body.newUserTelegramId,
      body.referralCode,
    );
    return { message: 'Referral code applied successfully' };
  }

  /**
   * POST /referrals/payment - Зафиксировать платеж пользователя
   */
  @Post('payment')
  @ApiOperation({
    summary: 'Зафиксировать платеж пользователя',
    description:
      'Увеличивает счетчик платежей у рефере пользователя на 1. Вызывается после того как пользователь сделал платеж.',
  })
  @ApiBody({
    type: RecordPaymentDto,
    examples: {
      example: {
        value: {
          telegramId: '987654321',
        } as RecordPaymentDto,
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Платеж успешно зафиксирован',
    schema: {
      example: {
        message: 'Payment recorded successfully',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async recordPayment(@Body() body: RecordPaymentDto): Promise<{
    message: string;
  }> {
    await this.referralsService.incrementPaymentCount(body.telegramId);
    return { message: 'Payment recorded successfully' };
  }

  /**
   * POST /referrals/bonus - Начислить бонусы рефереру
   */
  @Post('bonus')
  @ApiOperation({
    summary: 'Начислить бонусы рефереру пользователя',
    description:
      'Добавляет бонусы рефереру пользователя. Бонусы начисляются владельцу кода, который использовал данный пользователь при регистрации.',
  })
  @ApiBody({
    type: AddBonusDto,
    examples: {
      example: {
        value: {
          telegramId: '987654321',
          amount: 100.5,
        } as AddBonusDto,
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Бонусы успешно начислены',
    schema: {
      example: {
        message: 'Bonus added successfully',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async addBonus(@Body() body: AddBonusDto): Promise<{ message: string }> {
    await this.referralsService.addBonus(body.telegramId, body.amount);
    return { message: 'Bonus added successfully' };
  }

  /**
   * GET /referrals/:telegramId/my-referrals - Получить список рефереров
   */
  @Get(':telegramId/my-referrals')
  @ApiOperation({
    summary: 'Получить список приглашенных пользователей',
    description:
      'Возвращает список всех пользователей, которые зарегистрировались по реферальному коду данного пользователя.',
  })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя (владельца реферального кода)',
    example: '111111111',
  })
  @ApiResponse({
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
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async getMyReferrals(
    @Param('telegramId') telegramId: string,
  ): Promise<any[]> {
    return this.referralsService.getReferrals(telegramId);
  }
}
