import { ApiProperty } from '@nestjs/swagger';

export class CreateUserResponseDto {
  @ApiProperty({
    example: 1,
    description: 'ID пользователя',
  })
  id: number;

  @ApiProperty({
    example: '123456789',
    description: 'Telegram ID пользователя',
  })
  telegramId: string;

  @ApiProperty({
    example: 30,
    description: 'Возраст пользователя',
  })
  age: number;

  @ApiProperty({
    example: 180,
    description: 'Рост в сантиметрах',
  })
  height: number;

  @ApiProperty({
    example: 75,
    description: 'Вес в килограммах',
  })
  weight: number;

  @ApiProperty({
    example: 'М',
    description: 'Пол',
  })
  gender: string;

  @ApiProperty({
    example: 'Похудение',
    description: 'Цель',
  })
  goal: string;

  @ApiProperty({
    example: 'Средняя активность',
    description: 'Уровень активности',
  })
  activity: string;

  @ApiProperty({
    example: 1800,
    description: 'Целевое количество калорий в день',
  })
  targetCalories?: number;
}
