import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
@ApiTags('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Создать пользователя' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({
    status: 201,
    description: 'Пользователь успешно создан с targetCalories',
  })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Получить пользователя по telegramId или всех пользователей',
  })
  @ApiQuery({
    name: 'telegramId',
    required: false,
    description: 'Telegram ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Пользователь(и) найден(ы)',
  })
  async findByTelegramOrAll(@Query('telegramId') telegramId?: string) {
    if (telegramId) {
      return await this.usersService.findByTelegramId(telegramId);
    }
    return await this.usersService.findAll();
  }

  @Get('by-telegram/:telegramId')
  @ApiOperation({ summary: 'Получить пользователя по Telegram ID' })
  @ApiParam({
    name: 'telegramId',
    type: String,
    description: 'Telegram ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Пользователь найден',
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async findByTelegram(@Param('telegramId') telegramId: string) {
    return await this.usersService.findByTelegramId(telegramId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить пользователя по ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Пользователь найден',
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить пользователя' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'ID пользователя',
  })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({
    status: 200,
    description: 'Пользователь успешно обновлен',
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return await this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить пользователя' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'ID пользователя',
  })
  @ApiResponse({
    status: 200,
    description: 'Пользователь успешно удален',
  })
  @ApiResponse({
    status: 404,
    description: 'Пользователь не найден',
  })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.remove(id);
  }
}
