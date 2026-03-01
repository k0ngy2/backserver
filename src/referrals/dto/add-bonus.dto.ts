import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class AddBonusDto {
  @ApiProperty({
    example: '987654321',
    description:
      'Telegram ID пользователя который получит бонус (его рефереру)',
  })
  @IsString()
  telegramId: string;

  @ApiProperty({
    example: 100.5,
    description: 'Размер бонуса для начисления рефереру',
  })
  @IsNumber()
  amount: number;
}
