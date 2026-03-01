import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import {
  PROMPT_PHOTO_SYSTEM,
  PROMPT_TEXT_SYSTEM,
  PROMPT_VALIDATOR_SYSTEM,
  PROMPT_CORRECTOR_SYSTEM,
} from './constants/prompts';
import { AnalyzeFoodResponseDto } from './dto/analyze-food.dto';

@Injectable()
export class NutritionService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    if (!process.env.OPENAI_API_KEY) {
      console.warn('[NutritionService] OPENAI_API_KEY is not set');
    }
  }

  private getModel(mode: string = 'test'): string {
    if (mode === 'deployment') {
      return 'gpt-5';
    }
    // Default to test mode
    return 'gpt-4o-mini';
  }

  private cleanJson(text: string): string {
    return text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();
  }

  private roundNutrition(
    response: AnalyzeFoodResponseDto,
  ): AnalyzeFoodResponseDto {
    if (!response.nutrition) {
      return response;
    }

    // Round calories, protein, fat, carbs to whole numbers
    // but keep amount_g and estimated_weight_g with decimals
    const roundValue = (value: number) => Math.round(value);

    return {
      ...response,
      nutrition: {
        per_100g: {
          calories: roundValue(response.nutrition.per_100g.calories),
          protein: roundValue(response.nutrition.per_100g.protein),
          fat: roundValue(response.nutrition.per_100g.fat),
          carbs: roundValue(response.nutrition.per_100g.carbs),
        },
        total: {
          calories: roundValue(response.nutrition.total.calories),
          protein: roundValue(response.nutrition.total.protein),
          fat: roundValue(response.nutrition.total.fat),
          carbs: roundValue(response.nutrition.total.carbs),
        },
      },
    };
  }

  private calcTotalFromPer100g(
    response: AnalyzeFoodResponseDto,
  ): AnalyzeFoodResponseDto {
    if (!response.nutrition || !response.estimated_weight_g) {
      return response;
    }

    const per100g = response.nutrition.per_100g;
    const weight = response.estimated_weight_g;
    const multiplier = weight / 100;

    return {
      ...response,
      nutrition: {
        per_100g: per100g,
        total: {
          calories: per100g.calories * multiplier,
          protein: per100g.protein * multiplier,
          fat: per100g.fat * multiplier,
          carbs: per100g.carbs * multiplier,
        },
      },
    };
  }

  private calculateAndRound(
    response: AnalyzeFoodResponseDto,
  ): AnalyzeFoodResponseDto {
    const withTotal = this.calcTotalFromPer100g(response);
    return this.roundNutrition(withTotal);
  }

  async analyzePhoto(
    imageUrl: string,
    mode: string = 'test',
  ): Promise<AnalyzeFoodResponseDto> {
    const userContent = [
      {
        type: 'image_url',
        image_url: {
          url: imageUrl,
          detail: 'auto',
        },
      },
    ];

    const model = this.getModel(mode);
    const result = await this.callOpenAI(
      PROMPT_PHOTO_SYSTEM,
      userContent,
      model,
      'Photo Analysis',
    );

    const validated = await this.validateAnalysis(result, mode);

    return this.calculateAndRound(validated);
  }

  async analyzeText(
    description: string,
    mode: string = 'test',
  ): Promise<AnalyzeFoodResponseDto> {
    const userContent = [
      {
        type: 'text',
        text: description,
      },
    ];

    const model = this.getModel(mode);
    const result = await this.callOpenAI(
      PROMPT_TEXT_SYSTEM,
      userContent,
      model,
      'Text Analysis',
    );

    const validated = await this.validateAnalysis(result, mode);

    return this.calculateAndRound(validated);
  }

  async validateAnalysis(
    analysisJson: AnalyzeFoodResponseDto,
    mode: string = 'test',
  ): Promise<AnalyzeFoodResponseDto> {
    if (analysisJson.error === true) {
      return analysisJson;
    }

    const userContent = [
      {
        type: 'text',
        text: JSON.stringify(analysisJson),
      },
    ];

    const model = this.getModel(mode);
    const result = await this.callOpenAI(
      PROMPT_VALIDATOR_SYSTEM,
      userContent,
      model,
      'Validation',
    );

    return result;
  }

  async correctAnalysis(
    analysisJson: AnalyzeFoodResponseDto,
    userDescription: string,
    mode: string = 'test',
  ): Promise<AnalyzeFoodResponseDto> {
    if (analysisJson.error === true) {
      return analysisJson;
    }

    const userContent = [
      {
        type: 'text',
        text: `Результат анализа фотографии блюда:\n${JSON.stringify(analysisJson, null, 2)}\n\nУточнение пользователя:\n${userDescription}`,
      },
    ];

    const model = this.getModel(mode);
    const result = await this.callOpenAI(
      PROMPT_CORRECTOR_SYSTEM,
      userContent,
      model,
      'Correction',
    );

    return result;
  }

  async analyzePhotoWithText(
    imageUrl: string,
    description: string,
    mode: string = 'test',
  ): Promise<AnalyzeFoodResponseDto> {
    // Step 1: Analyze photo
    const userContent = [
      {
        type: 'image_url',
        image_url: {
          url: imageUrl,
          detail: 'auto',
        },
      },
    ];

    const model = this.getModel(mode);
    const photoResult = await this.callOpenAI(
      PROMPT_PHOTO_SYSTEM,
      userContent,
      model,
      'Photo Analysis',
    );

    const photoValidated = await this.validateAnalysis(photoResult, mode);

    if (photoValidated.error === true) {
      return photoValidated;
    }

    // Step 2: Correct with user's text description
    const corrected = await this.correctAnalysis(
      photoValidated,
      description,
      mode,
    );

    if (corrected.error === true) {
      return corrected;
    }

    // Step 3: Validate the corrected analysis
    const validated = await this.validateAnalysis(corrected, mode);

    return this.calculateAndRound(validated);
  }

  private async callOpenAI(
    systemPrompt: string,
    userContent: any[],
    model: string,
    stepName: string,
  ): Promise<AnalyzeFoodResponseDto> {
    try {
      const response = await this.openai.chat.completions.create({
        model,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userContent,
          },
        ],
        max_tokens: 6000,
        temperature: 0.2,
      });

      const content = response.choices[0]?.message?.content || '{}';
      const cleanedContent = this.cleanJson(content);

      let parsed: AnalyzeFoodResponseDto;
      try {
        parsed = JSON.parse(cleanedContent) as AnalyzeFoodResponseDto;
        console.log(
          `[OpenAI Response] ${stepName}:`,
          JSON.stringify(parsed, null, 2),
        );
      } catch (parseError) {
        console.error(
          `[OpenAI Response] ${stepName}: Failed to parse JSON`,
          parseError,
        );
        parsed = { error: true } as AnalyzeFoodResponseDto;
      }

      return parsed;
    } catch (error) {
      let errorMessage = 'Unknown error';
      if (error instanceof Error) {
        errorMessage = error.message;
      } else {
        errorMessage = String(error);
      }
      console.error(`[OpenAI Error] ${stepName}:`, errorMessage);
      throw new Error(`${stepName} failed: ${errorMessage}`);
    }
  }
}
