import { Controller, Get, Patch, Body, Param, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { ProgressService } from './progress.service';
import { ProgressDto, UpdateProgressGoalDto } from './dto/progress.dto';
import { AddMacronutrientsDto } from './dto/add-macronutrients.dto';

@Controller('progress')
@ApiTags('progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get(':telegramId')
  @ApiOperation({ summary: 'Получить прогресс по Telegram ID' })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Прогресс найден',
  })
  @ApiResponse({
    status: 404,
    description: 'Прогресс не найден',
  })
  async getProgress(@Param('telegramId') telegramId: string) {
    return await this.progressService.findByTelegramId(telegramId);
  }

  @Patch(':telegramId/goal')
  @ApiOperation({ summary: 'Обновить цель пользователя и пересчитать калории' })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiBody({ type: UpdateProgressGoalDto })
  @ApiResponse({
    status: 200,
    description: 'Цель успешно обновлена и калории пересчитаны',
  })
  async updateGoal(
    @Param('telegramId') telegramId: string,
    @Body() updateGoalDto: UpdateProgressGoalDto,
  ) {
    return await this.progressService.updateGoal(
      telegramId,
      updateGoalDto.goal,
    );
  }

  @Patch(':telegramId')
  @ApiOperation({ summary: 'Обновить прогресс пользователя' })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiBody({ type: ProgressDto })
  @ApiResponse({
    status: 200,
    description: 'Прогресс успешно обновлен',
  })
  async updateProgress(
    @Param('telegramId') telegramId: string,
    @Body() progressDto: Partial<ProgressDto>,
  ) {
    return await this.progressService.updateProgress(telegramId, progressDto);
  }

  @Get(':telegramId/macronutrients')
  @ApiOperation({ summary: 'Получить целевые БЖУ пользователя' })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'БЖУ найдены',
    schema: {
      example: {
        protein: 150,
        fat: 65,
        carbs: 200,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async getMacronutrients(@Param('telegramId') telegramId: string) {
    return await this.progressService.calculateTargetMacronutrients(telegramId);
  }

  @Post(':telegramId/add-macronutrients')
  @ApiOperation({
    summary: 'Добавить/инкрементировать БЖУ и калории пользователя',
  })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiBody({ type: AddMacronutrientsDto })
  @ApiResponse({
    status: 200,
    description: 'БЖУ успешно добавлены',
  })
  @ApiResponse({
    status: 404,
    description: 'Прогресс пользователя не найден',
  })
  async addMacronutrients(
    @Param('telegramId') telegramId: string,
    @Body() addMacronutrientsDto: Omit<AddMacronutrientsDto, 'telegramId'>,
  ) {
    return await this.progressService.addMacronutrients(
      telegramId,
      addMacronutrientsDto,
    );
  }
}
