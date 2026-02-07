import {
  Controller,
  Post,
  Body,
  Query,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiBody,
  ApiResponse,
} from '@nestjs/swagger';
import { NutritionService } from './nutrition.service';
import { AnalyzeFoodDto, AnalyzeFoodResponseDto } from './dto/analyze-food.dto';

@Controller('food-analysis')
@ApiTags('food')
export class NutritionController {
  constructor(private readonly nutritionService: NutritionService) {}

  @Post('analyze')
  @ApiOperation({
    summary: 'Анализ питания продукта',
    description:
      'Анализирует фотографию, текстовое описание или комбинацию (imageUrl+text) и возвращает полную информацию о питательной ценности. Если передать оба параметра (imageUrl и text), сначала анализируется фото, потом результат корректируется на основе текста пользователя.',
  })
  @ApiBody({
    type: AnalyzeFoodDto,
    description:
      'Отправьте imageUrl, text или оба параметра (imageUrl+text для трёхэтапного анализа: фото → коррекция → валидация)',
    required: false,
  })
  @ApiQuery({
    name: 'text',
    type: String,
    required: false,
    description:
      'Текстовое описание или уточнение продукта (вместе с imageUrl или отдельно)',
  })
  @ApiQuery({
    name: 'imageUrl',
    type: String,
    required: false,
    description:
      'URL изображения продукта (вместе с text для комбинированного анализа или отдельно). Поддерживает HTTPS URL',
  })
  @ApiQuery({
    name: 'mode',
    type: String,
    required: false,
    enum: ['test', 'deployment'],
    description:
      'Режим API: "test" (gpt-4o-mini, быстро, дешево) или "deployment" (gpt-4o, точнее). По умолчанию: "test"',
  })
  @ApiResponse({
    status: 200,
    description: 'Успешный анализ питания',
    type: AnalyzeFoodResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ошибка валидации входных данных',
  })
  @ApiResponse({
    status: 500,
    description: 'Ошибка при анализе (проблема с OpenAI или парсингом)',
  })
  async analyzeFoodNutrition(
    @Body() dto?: AnalyzeFoodDto,
    @Query('text') queryText?: string,
    @Query('imageUrl') queryImageUrl?: string,
    @Query('mode') mode: string = 'test',
  ): Promise<AnalyzeFoodResponseDto> {
    // Support both body and query parameters
    const imageUrl = dto?.imageUrl || queryImageUrl;
    const text = dto?.text || queryText;

    // Validate mode parameter
    if (mode !== 'deployment' && mode !== 'test') {
      throw new BadRequestException(
        'Invalid mode. Use "deployment" (gpt-4o) or "test" (gpt-4o-mini). Default is "test".',
      );
    }

    // Validate input
    if (!imageUrl && !text) {
      throw new BadRequestException(
        'Either imageUrl or text description is required. Use ?imageUrl=https://... or send JSON body: {"imageUrl": "https://..."}',
      );
    }

    try {
      let analysis: AnalyzeFoodResponseDto;

      // Route to appropriate analysis method
      if (imageUrl && text) {
        // Combined analysis: photo -> correction -> validation
        analysis = await this.nutritionService.analyzePhotoWithText(
          imageUrl,
          text,
          mode,
        );
      } else if (imageUrl) {
        // Photo only analysis: photo -> validation
        analysis = await this.nutritionService.analyzePhoto(imageUrl, mode);
      } else if (text) {
        // Text only analysis: text -> validation
        analysis = await this.nutritionService.analyzeText(text, mode);
      } else {
        throw new BadRequestException('No valid input provided');
      }

      // All analysis methods already include validation and rounding
      return analysis;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }

      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error occurred';

      throw new InternalServerErrorException({
        message: 'Failed to analyze food nutrition',
        details: errorMessage,
      });
    }
  }
}
