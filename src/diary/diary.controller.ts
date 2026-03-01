import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { DiaryService } from './diary.service';
import { AddFoodEntryDto } from './dto/add-food-entry.dto';
import { FoodEntryResponseDto } from './dto/food-entry-response.dto';

@ApiTags('diary')
@Controller('diary')
export class DiaryController {
  constructor(private readonly diaryService: DiaryService) {}

  /**
   * POST /diary/add-to-diary
   * Добавить запись в дневник (когда пользователь выбрал "добавить в дневник")
   */
  @Post('add-to-diary')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Добавить запись в дневник',
    description:
      'Добавляет блюдо в дневник пользователя (isInDiary: true). Вызывается когда пользователь выбрал кнопку "Добавить в дневник".',
  })
  @ApiResponse({
    status: 201,
    description: 'Запись успешно добавлена в дневник',
    type: FoodEntryResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Некорректные данные в запросе',
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async addFoodEntry(
    @Body() dto: AddFoodEntryDto,
  ): Promise<FoodEntryResponseDto> {
    return this.diaryService.addFoodEntry(dto);
  }

  /**
   * POST /diary/continue
   * Добавить запись только в историю (когда пользователь выбрал "Продолжить")
   */
  @Post('continue')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Добавить запись только в историю',
    description:
      'Добавляет блюдо только в историю, БЕЗ добавления в дневник (isInDiary: false). Вызывается когда пользователь выбрал кнопку "Продолжить".',
  })
  @ApiResponse({
    status: 201,
    description: 'Запись успешно добавлена в историю',
    type: FoodEntryResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Некорректные данные в запросе',
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async addToHistoryOnly(
    @Body() dto: AddFoodEntryDto,
  ): Promise<FoodEntryResponseDto> {
    return this.diaryService.addToHistoryOnly(dto);
  }

  /**
   * GET /diary/:telegramId
   * Получить текущий дневник пользователя
   */
  @Get(':telegramId')
  @ApiOperation({
    summary: 'Получить текущий дневник',
    description:
      'Возвращает все записи текущего дневника пользователя (isInDiary: true)',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'Список записей в дневнике',
    type: [FoodEntryResponseDto],
  })
  async getDiary(
    @Param('telegramId') telegramId: string,
  ): Promise<FoodEntryResponseDto[]> {
    return this.diaryService.getDiary(telegramId);
  }

  /**
   * GET /diary/:telegramId/by-type
   * Получить дневник фильтрованный по типу приема пищи
   */
  @Get(':telegramId/by-type')
  @ApiOperation({
    summary: 'Получить дневник по типу приема пищи',
    description:
      'Возвращает записи дневника отфильтрованные по типу приема пищи',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiQuery({
    name: 'mealType',
    description: 'Тип приема пищи',
    enum: ['Завтрак', 'Обед', 'Ужин', 'Перекус'],
  })
  @ApiResponse({
    status: 200,
    description: 'Отфильтрованный список записей',
    type: [FoodEntryResponseDto],
  })
  async getDiaryByMealType(
    @Param('telegramId') telegramId: string,
    @Query('mealType') mealType: string,
  ): Promise<FoodEntryResponseDto[]> {
    return this.diaryService.getDiaryByMealType(telegramId, mealType);
  }

  /**
   * GET /diary/:telegramId/stats
   * Получить статистику текущего дневника
   */
  @Get(':telegramId/stats')
  @ApiOperation({
    summary: 'Получить статистику дневника',
    description:
      'Возвращает суммарные данные по калориям и БЖУ для текущего дневника',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'Статистика дневника',
    schema: {
      example: {
        totalCalories: 450,
        totalProtein: 18,
        totalFat: 13,
        totalCarbs: 65,
        mealCount: 2,
      },
    },
  })
  async getDiaryStats(@Param('telegramId') telegramId: string): Promise<{
    totalCalories: number;
    totalProtein: number;
    totalFat: number;
    totalCarbs: number;
    mealCount: number;
  }> {
    return this.diaryService.getDiaryStats(telegramId);
  }

  /**
   * POST /diary/:telegramId/reset
   * Обнулить дневник (очистить все текущие записи)
   */
  @Post(':telegramId/reset')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Очистить дневник',
    description:
      'Перемещает все записи из дневника в историю (isInDiary: false). Используется для начала нового периода.',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'Дневник успешно очищен',
    schema: {
      example: {
        resetCount: 5,
      },
    },
  })
  async resetDiary(
    @Param('telegramId') telegramId: string,
  ): Promise<{ resetCount: number }> {
    return this.diaryService.resetDiary(telegramId);
  }

  /**
   * POST /diary/:telegramId/remove/:entryId
   * Удалить конкретную запись из дневника (останется в истории)
   */
  @Post(':telegramId/remove/:entryId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Удалить запись из дневника',
    description:
      'Удаляет конкретную запись из дневника, но оставляет её в истории',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiParam({
    name: 'entryId',
    description: 'ID записи для удаления',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Запись удалена из дневника',
    type: FoodEntryResponseDto,
  })
  async removeFromDiary(
    @Param('entryId') entryId: string,
  ): Promise<FoodEntryResponseDto> {
    return this.diaryService.removeFromDiary(parseInt(entryId));
  }

  /**
   * POST /diary/:telegramId/restore/:entryId
   * Добавить запись обратно в дневник
   */
  @Post(':telegramId/restore/:entryId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Восстановить запись в дневнике',
    description: 'Добавляет запись обратно в дневник (isInDiary: true)',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiParam({
    name: 'entryId',
    description: 'ID записи для восстановления',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Запись восстановлена в дневнике',
    type: FoodEntryResponseDto,
  })
  async addBackToDiary(
    @Param('entryId') entryId: string,
  ): Promise<FoodEntryResponseDto> {
    return this.diaryService.addBackToDiary(parseInt(entryId));
  }
}
