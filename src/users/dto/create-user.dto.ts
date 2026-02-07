import { IsString, IsInt, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'john_doe',
    description: 'Имя пользователя',
  })
  @IsString()
  username: string;

  @ApiPropertyOptional({
    example: 30,
    description: 'Возраст пользователя',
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
    example: 'male',
    description: 'Пол (male/female)',
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({
    example: 'weight_loss',
    description: 'Цель (weight_loss/muscle_gain/maintenance)',
  })
  @IsOptional()
  @IsString()
  goal?: string;
}
