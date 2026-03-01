import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class NutritionValuesDto {
  @ApiProperty({
    description: 'Килокалории',
    example: 250,
  })
  @IsNotEmpty()
  @IsNumber()
  calories: number;

  @ApiProperty({
    description: 'Белки (граммы)',
    example: 10,
  })
  @IsNotEmpty()
  @IsNumber()
  protein: number;

  @ApiProperty({
    description: 'Жиры (граммы)',
    example: 8,
  })
  @IsNotEmpty()
  @IsNumber()
  fat: number;

  @ApiProperty({
    description: 'Углеводы (граммы)',
    example: 30,
  })
  @IsNotEmpty()
  @IsNumber()
  carbs: number;
}

export class NutritionDto {
  @ApiProperty({
    description: 'Питательные вещества на 100 грамм',
    type: NutritionValuesDto,
  })
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => NutritionValuesDto)
  per_100g: NutritionValuesDto;

  @ApiProperty({
    description: 'Полные потребления питательных веществ для блюда',
    type: NutritionValuesDto,
  })
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => NutritionValuesDto)
  total: NutritionValuesDto;
}
