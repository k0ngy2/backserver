import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AnalyzeFoodDto {
  @ApiPropertyOptional({
    example: 'https://example.com/food.jpg',
    description: 'HTTPS URL изображения продукта',
  })
  imageUrl?: string;

  @ApiPropertyOptional({
    example: 'Паста с томатным соусом и курицей',
    description: 'Текстовое описание продукта',
  })
  text?: string;
}

export class NutritionPerServingDto {
  @ApiProperty({ example: 150, description: 'Калории' })
  calories: number;

  @ApiProperty({ example: 10, description: 'Белки (гр)' })
  protein: number;

  @ApiProperty({ example: 5, description: 'Жиры (гр)' })
  fat: number;

  @ApiProperty({ example: 20, description: 'Углеводы (гр)' })
  carbs: number;
}

export class IngredientDto {
  @ApiProperty({ example: 'Помидоры', description: 'Название ингредиента' })
  name: string;

  @ApiProperty({ example: 150, description: 'Количество в граммах' })
  amount_g: number;
}

export class AnalyzeFoodResponseDto {
  @ApiPropertyOptional({
    example: 'Паста с томатным соусом',
    description: 'Название блюда',
  })
  dish?: string;

  @ApiPropertyOptional({
    type: [IngredientDto],
    description: 'Список ингредиентов',
  })
  ingredients?: IngredientDto[];

  @ApiPropertyOptional({
    example: 250,
    description: 'Примерный вес блюда в граммах',
  })
  estimated_weight_g?: number;

  @ApiPropertyOptional({
    description: 'Пищевая ценность на 100г и в целом',
    example: {
      per_100g: {
        calories: 150,
        protein: 10,
        fat: 5,
        carbs: 20,
      },
      total: {
        calories: 375,
        protein: 25,
        fat: 12.5,
        carbs: 50,
      },
    },
  })
  nutrition?: {
    per_100g: NutritionPerServingDto;
    total: NutritionPerServingDto;
  };

  @ApiPropertyOptional({
    example: false,
    description: 'Флаг ошибки при анализе',
  })
  error?: boolean;
}
