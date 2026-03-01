import {
  Controller,
  Get,
  Delete,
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
import { HistoryService } from './history.service';
import { FoodEntryResponseDto } from '../diary/dto/food-entry-response.dto';

@ApiTags('history')
@Controller('history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  /**
   * GET /history/:telegramId
   * Получить полную историю запросов пользователя (все записи)
   */
  @Get(':telegramId')
  @ApiOperation({
    summary: 'Получить полную историю',
    description:
      'Возвращает все когда-либо добавленные запросы пользователя, как из дневника (isInDiary: true), так и из истории (isInDiary: false)',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'Полная история записей',
    type: [FoodEntryResponseDto],
  })
  async getHistory(
    @Param('telegramId') telegramId: string,
  ): Promise<FoodEntryResponseDto[]> {
    return this.historyService.getHistory(telegramId);
  }

  /**
   * GET /history/:telegramId/by-type
   * Получить историю с фильтром по типу приема пищи
   */
  @Get(':telegramId/by-type')
  @ApiOperation({
    summary: 'Получить историю по типу приема пищи',
    description:
      'Возвращает историю отфильтрованную по типу приема пищи за все время',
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
    description: 'Отфильтрованная история',
    type: [FoodEntryResponseDto],
  })
  async getHistoryByMealType(
    @Param('telegramId') telegramId: string,
    @Query('mealType') mealType: string,
  ): Promise<FoodEntryResponseDto[]> {
    return this.historyService.getHistoryByMealType(telegramId, mealType);
  }

  /**
   * GET /history/:telegramId/date-range
   * Получить историю за определённый период
   */
  @Get(':telegramId/date-range')
  @ApiOperation({
    summary: 'Получить историю за период',
    description: 'Возвращает записи за указанный временной период',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiQuery({
    name: 'startDate',
    description: 'Начальная дата в формате ISO (YYYY-MM-DD)',
    example: '2026-02-20',
  })
  @ApiQuery({
    name: 'endDate',
    description: 'Конечная дата в формате ISO (YYYY-MM-DD)',
    example: '2026-02-22',
  })
  @ApiResponse({
    status: 200,
    description: 'Записи за указанный период',
    type: [FoodEntryResponseDto],
  })
  async getHistoryByDateRange(
    @Param('telegramId') telegramId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ): Promise<FoodEntryResponseDto[]> {
    return this.historyService.getHistoryByDateRange(
      telegramId,
      new Date(startDate),
      new Date(endDate),
    );
  }

  /**
   * GET /history/:telegramId/stats
   * Получить статистику полной истории пользователя
   */
  @Get(':telegramId/stats')
  @ApiOperation({
    summary: 'Получить статистику полной истории',
    description: 'Возвращает суммарную статистику по всем записям за все время',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'Полная статистика',
    schema: {
      example: {
        totalCalories: 2500,
        totalProtein: 100,
        totalFat: 80,
        totalCarbs: 300,
        totalMeals: 10,
        currentDiaryMeals: 3,
        oldMeals: 7,
      },
    },
  })
  async getHistoryStats(@Param('telegramId') telegramId: string): Promise<{
    totalCalories: number;
    totalProtein: number;
    totalFat: number;
    totalCarbs: number;
    totalMeals: number;
    currentDiaryMeals: number;
    oldMeals: number;
  }> {
    return this.historyService.getHistoryStats(telegramId);
  }

  /**
   * GET /history/:telegramId/meal-type-stats
   * Получить статистику по типам приема пищи
   */
  @Get(':telegramId/meal-type-stats')
  @ApiOperation({
    summary: 'Получить статистику по типам приема пищи',
    description:
      'Возвращает статистику каждого типа приема пищи (завтрак, обед, ужин, перекус) за все время',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'Статистика по типам приема пищи',
    schema: {
      example: {
        Завтрак: {
          count: 10,
          totalCalories: 2000,
          totalProtein: 80,
          totalFat: 50,
          totalCarbs: 250,
        },
        Обед: {
          count: 15,
          totalCalories: 3500,
          totalProtein: 140,
          totalFat: 100,
          totalCarbs: 350,
        },
        Ужин: {
          count: 12,
          totalCalories: 2800,
          totalProtein: 120,
          totalFat: 80,
          totalCarbs: 280,
        },
        Перекус: {
          count: 8,
          totalCalories: 800,
          totalProtein: 20,
          totalFat: 20,
          totalCarbs: 100,
        },
      },
    },
  })
  async getMealTypeStats(@Param('telegramId') telegramId: string): Promise<{
    [key: string]: {
      count: number;
      totalCalories: number;
      totalProtein: number;
      totalFat: number;
      totalCarbs: number;
    };
  }> {
    return this.historyService.getMealTypeStats(telegramId);
  }

  /**
   * DELETE /history/:telegramId/:entryId
   * Удалить конкретную запись из истории (безвозвратно)
   */
  @Delete(':telegramId/:entryId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Удалить запись из истории',
    description:
      'Полностью удаляет запись из истории (безвозвратно). Эта операция не может быть отменена.',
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
    description: 'Запись успешно удалена из истории',
    type: FoodEntryResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Запись не найдена',
  })
  async deleteEntry(
    @Param('entryId') entryId: string,
  ): Promise<FoodEntryResponseDto> {
    return this.historyService.deleteEntry(parseInt(entryId));
  }

  /**
   * DELETE /history/:telegramId
   * Удалить всю историю пользователя (безвозвратно)
   */
  @Delete(':telegramId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Удалить всю историю',
    description:
      'Полностью удаляет всю историю пользователя (безвозвратно). Эта операция не может быть отменена.',
  })
  @ApiParam({
    name: 'telegramId',
    description: 'Telegram ID пользователя',
    example: '123456789',
  })
  @ApiResponse({
    status: 200,
    description: 'История успешно удалена',
    schema: {
      example: {
        deletedCount: 10,
      },
    },
  })
  async deleteAllHistory(
    @Param('telegramId') telegramId: string,
  ): Promise<{ deletedCount: number }> {
    return this.historyService.deleteAllHistory(telegramId);
  }
}
