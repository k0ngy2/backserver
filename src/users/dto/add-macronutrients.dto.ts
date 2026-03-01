import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AddMacronutrientsDto {
  @ApiProperty({
    example: '123456789',
    description: 'Telegram ID пользователя',
  })
  @IsString()
  telegramId: string;

  @ApiPropertyOptional({
    example: 500,
    description: 'Количество калорий для добавления',
  })
  @IsOptional()
  @IsNumber()
  calories?: number;

  @ApiPropertyOptional({
    example: 60,
    description: 'Количество белков для добавления (гр)',
  })
  @IsOptional()
  @IsNumber()
  protein?: number;

  @ApiPropertyOptional({
    example: 30,
    description: 'Количество жиров для добавления (гр)',
  })
  @IsOptional()
  @IsNumber()
  fat?: number;

  @ApiPropertyOptional({
    example: 100,
    description: 'Количество углеводов для добавления (гр)',
  })
  @IsOptional()
  @IsNumber()
  carbs?: number;
}
