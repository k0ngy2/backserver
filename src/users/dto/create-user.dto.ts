import { IsString, IsInt, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum GenderEnum {
  MALE = 'М',
  FEMALE = 'Ж',
}

export enum GoalEnum {
  WEIGHT_LOSS = 'Похудение',
  MAINTENANCE = 'Поддержка',
  MUSCLE_GAIN = 'Набор',
}

export class CreateUserDto {
  @ApiProperty({
    example: '123456789',
    description: 'Telegram ID пользователя',
  })
  @IsString()
  telegramId: string;

  @ApiPropertyOptional({
    example: 30,
    description: 'Возраст пользователя (число)',
  })
  @IsOptional()
  @IsInt()
  age?: number;

  @ApiPropertyOptional({
    example: 180,
    description: 'Рост в сантиметрах',
  })
  @IsOptional()
  @IsNumber()
  height?: number;

  @ApiPropertyOptional({
    example: 75,
    description: 'Вес в килограммах',
  })
  @IsOptional()
  @IsNumber()
  weight?: number;

  @ApiPropertyOptional({
    example: 'М',
    description: 'Пол (М или Ж)',
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({
    example: 'Похудение',
    description: 'Цель (Похудение, Поддержка, Набор)',
  })
  @IsOptional()
  @IsString()
  goal?: string;

  @ApiPropertyOptional({
    example: 'Средняя активность',
    description:
      'Уровень активности (Минимальная активность, Лёгкая активность, Средняя активность, Высокая активность)',
  })
  @IsOptional()
  @IsString()
  activity?: string;

  @ApiPropertyOptional({
    example: 'UTC+2',
    description: 'Временная зона (например UTC+2, UTC+3, UTC-5)',
  })
  @IsOptional()
  @IsString()
  timeZone?: string;

  @ApiPropertyOptional({
    example: 'test',
    description: 'Режим работы (test - gpt-4o-mini, deployment - gpt-5)',
    enum: ['test', 'deployment'],
  })
  @IsOptional()
  @IsString()
  mode?: string;

  @ApiPropertyOptional({
    example: '12345678',
    description: 'Использованный реферальный код (8-значный код цифр)',
  })
  @IsOptional()
  @IsString()
  usedReferralCode?: string;
}
