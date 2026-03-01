import { Controller, Get, Patch, Body, Param } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('profile')
@ApiTags('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(':telegramId')
  @ApiOperation({
    summary: 'Получить полный профиль пользователя',
    description:
      'Возвращает все данные пользователя (User + Progress + будущие таблицы) по Telegram ID',
  })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Профиль пользователя найден',
    schema: {
      example: {
        user: {
          id: 1,
          telegramId: '123456789',
          age: 25,
          height: 180,
          weight: 75,
          gender: 'М',
          goal: 'Поддержка',
          activity: 'Средняя активность',
          timeZone: 'UTC+2',
        },
        progress: {
          id: 1,
          telegramId: '123456789',
          targetCalories: 2000,
          gainedCalories: 1500,
          targetProtein: 150,
          targetFat: 65,
          targetCarbs: 200,
          gainedProtein: 120,
          gainedFat: 50,
          gainedCarbs: 180,
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async getProfile(@Param('telegramId') telegramId: string) {
    return await this.profileService.getProfile(telegramId);
  }

  @Patch(':telegramId')
  @ApiOperation({
    summary: 'Обновить профиль пользователя',
    description:
      'Обновляет данные пользователя (age, height, weight, gender, goal, activity, timeZone). Если изменяются данные влияющие на калории, они автоматически пересчитываются.',
  })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiBody({
    type: UpdateProfileDto,
    description: 'Поля для обновления (все опциональны)',
  })
  @ApiResponse({
    status: 200,
    description: 'Профиль успешно обновлен',
    schema: {
      example: {
        id: 1,
        telegramId: '123456789',
        age: 26,
        height: 182,
        weight: 73,
        gender: 'М',
        goal: 'Похудение',
        activity: 'Высокая активность',
        timeZone: 'UTC+3',
        progress: {
          id: 1,
          telegramId: '123456789',
          targetCalories: 1800,
          gainedCalories: 0,
          targetProtein: 160,
          targetFat: 60,
          targetCarbs: 180,
          gainedProtein: 0,
          gainedFat: 0,
          gainedCarbs: 0,
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async updateProfile(
    @Param('telegramId') telegramId: string,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return await this.profileService.updateProfile(
      telegramId,
      updateProfileDto,
    );
  }
}
