import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProgressDto {
  @ApiProperty({
    example: '123456789',
    description: 'Telegram ID пользователя',
  })
  @IsString()
  telegramId: string;

  @ApiPropertyOptional({
    example: 2000,
    description: 'Целевое количество калорий в день',
  })
  @IsOptional()
  @IsNumber()
  targetCalories?: number;

  @ApiPropertyOptional({
    example: 500,
    description: 'Полученные калории в день',
  })
  @IsOptional()
  @IsNumber()
  gainedCalories?: number;

  @ApiPropertyOptional({
    example: 150,
    description: 'Целевое количество белков в день (гр)',
  })
  @IsOptional()
  @IsNumber()
  targetProtein?: number;

  @ApiPropertyOptional({
    example: 65,
    description: 'Целевое количество жиров в день (гр)',
  })
  @IsOptional()
  @IsNumber()
  targetFat?: number;

  @ApiPropertyOptional({
    example: 200,
    description: 'Целевое количество углеводов в день (гр)',
  })
  @IsOptional()
  @IsNumber()
  targetCarbs?: number;

  @ApiPropertyOptional({
    example: 60,
    description: 'Полученные белки в день (гр)',
  })
  @IsOptional()
  @IsNumber()
  gainedProtein?: number;

  @ApiPropertyOptional({
    example: 30,
    description: 'Полученные жиры в день (гр)',
  })
  @IsOptional()
  @IsNumber()
  gainedFat?: number;

  @ApiPropertyOptional({
    example: 100,
    description: 'Полученные углеводы в день (гр)',
  })
  @IsOptional()
  @IsNumber()
  gainedCarbs?: number;
}

export class UpdateProgressGoalDto {
  @ApiProperty({
    example: 'Похудение',
    description: 'Цель (Похудение, Поддержка, Набор)',
    enum: ['Похудение', 'Поддержка', 'Набор'],
  })
  @IsEnum(['Похудение', 'Поддержка', 'Набор'])
  goal: string;
}
