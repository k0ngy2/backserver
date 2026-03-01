import { IsString, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { NutritionDto } from './nutrition.dto';

export class AddFoodEntryDto {
  @ApiProperty({
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @IsNotEmpty()
  @IsString()
  telegramId: string;

  @ApiProperty({
    description: 'Название блюда',
    example: 'Борщ со сметаной',
  })
  @IsNotEmpty()
  @IsString()
  mealName: string;

  @ApiProperty({
    description: 'Питательные вещества (на 100г и полное блюдо)',
    type: NutritionDto,
    example: {
      per_100g: {
        calories: 250,
        protein: 10,
        fat: 8,
        carbs: 30,
      },
      total: {
        calories: 1000,
        protein: 40,
        fat: 32,
        carbs: 120,
      },
    },
  })
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => NutritionDto)
  nutrition: NutritionDto;

  @ApiProperty({
    description: 'Тип приема пищи',
    enum: ['Завтрак', 'Обед', 'Ужин', 'Перекус'],
    example: 'Обед',
  })
  @IsNotEmpty()
  @IsString()
  mealType: string; // Завтрак, Обед, Ужин, Перекус
}
