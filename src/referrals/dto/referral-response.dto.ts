import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReferralResponseDto {
  @ApiProperty({
    example: '111111111',
    description: 'Telegram ID пользователя',
  })
  telegramId: string;

  @ApiProperty({
    example: '87654321',
    description: '8-значный реферальный код пользователя',
  })
  referralCode: string;

  @ApiPropertyOptional({
    example: '12345678',
    description: 'Реферальный код приглашателя (может быть пустым)',
  })
  usedReferralCode?: string;

  @ApiProperty({
    example: 5,
    description: 'Количество приглашенных пользователей',
  })
  referralsCount: number;

  @ApiProperty({
    example: 2,
    description: 'Количество платежей от приглашенных пользователей',
  })
  paymentsCount: number;

  @ApiProperty({
    example: 150.5,
    description: 'Общая сумма начисленных бонусов',
  })
  bonusAccrued: number;
}
