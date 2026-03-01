import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class RecordPaymentDto {
  @ApiProperty({
    example: '987654321',
    description: 'Telegram ID пользователя который сделал платеж',
  })
  @IsString()
  telegramId: string;
}
