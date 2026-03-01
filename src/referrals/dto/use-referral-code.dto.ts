import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UseReferralCodeDto {
  @ApiProperty({
    example: '987654321',
    description: 'Telegram ID нового пользователя',
  })
  @IsString()
  newUserTelegramId: string;

  @ApiProperty({
    example: '87654321',
    description: '8-значный реферальный код приглашателя',
  })
  @IsString()
  referralCode: string;
}
