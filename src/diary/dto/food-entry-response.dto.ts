import { ApiProperty } from '@nestjs/swagger';
import { NutritionDto } from './nutrition.dto';

export class FoodEntryResponseDto {
  @ApiProperty({
    description: 'Уникальный ID записи',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  telegramId: string;

  @ApiProperty({
    description: 'Время добавления записи',
    example: '2026-02-22T10:30:00Z',
  })
  timestamp: Date;

  @ApiProperty({
    description: 'Название блюда',
    example: 'Борщ со сметаной',
  })
  mealName: string;

  @ApiProperty({
    description: 'Питательные вещества (на 100г и полное блюдо)',
    type: NutritionDto,
  })
  nutrition: NutritionDto;

  @ApiProperty({
    description: 'Тип приема пищи',
    example: 'Обед',
  })
  mealType: string;

  @ApiProperty({
    description: 'Находится ли в текущем дневнике',
    example: true,
  })
  isInDiary: boolean;

  @ApiProperty({
    description: 'Отображается ли в графике питание',
    example: true,
  })
  isInChart: boolean;
}
