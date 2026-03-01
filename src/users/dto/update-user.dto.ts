import { IsString, IsInt, IsOptional, IsNumber } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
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
}
