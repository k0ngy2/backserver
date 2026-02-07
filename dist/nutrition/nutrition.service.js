"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NutritionService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
const prompts_1 = require("./constants/prompts");
const api_urls_1 = require("./constants/api-urls");
let NutritionService = class NutritionService {
    apiKey;
    apiBaseUrl = api_urls_1.API_URLS.OPENAI.CHAT_COMPLETIONS;
    constructor() {
        this.apiKey = process.env.OPENAI_API_KEY || '';
        if (!this.apiKey) {
            console.warn('[NutritionService] OPENAI_API_KEY is not set');
        }
    }
    getModel(mode = 'test') {
        if (mode === 'deployment') {
            return 'gpt-4o';
        }
        return 'gpt-4o-mini';
    }
    cleanJson(text) {
        return text
            .replace(/```json/g, '')
            .replace(/```/g, '')
            .trim();
    }
    roundNutrition(response) {
        if (!response.nutrition) {
            return response;
        }
        const roundValue = (value) => Math.round(value);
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
    async analyzePhoto(imageUrl, mode = 'test') {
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
        const result = await this.callOpenAI(prompts_1.PROMPT_PHOTO_SYSTEM, userContent, model, 'Photo Analysis');
        const validated = await this.validateAnalysis(result, mode);
        return this.roundNutrition(validated);
    }
    async analyzeText(description, mode = 'test') {
        const userContent = [
            {
                type: 'text',
                text: description,
            },
        ];
        const model = this.getModel(mode);
        const result = await this.callOpenAI(prompts_1.PROMPT_TEXT_SYSTEM, userContent, model, 'Text Analysis');
        const validated = await this.validateAnalysis(result, mode);
        return this.roundNutrition(validated);
    }
    async validateAnalysis(analysisJson, mode = 'test') {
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
        const result = await this.callOpenAI(prompts_1.PROMPT_VALIDATOR_SYSTEM, userContent, model, 'Validation');
        return result;
    }
    async correctAnalysis(analysisJson, userDescription, mode = 'test') {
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
        const result = await this.callOpenAI(prompts_1.PROMPT_CORRECTOR_SYSTEM, userContent, model, 'Correction');
        return result;
    }
    async analyzePhotoWithText(imageUrl, description, mode = 'test') {
        const photoAnalysis = await this.analyzePhoto(imageUrl, mode);
        if (photoAnalysis.error === true) {
            return photoAnalysis;
        }
        const corrected = await this.correctAnalysis(photoAnalysis, description, mode);
        if (corrected.error === true) {
            return corrected;
        }
        const validated = await this.validateAnalysis(corrected, mode);
        return this.roundNutrition(validated);
    }
    async callOpenAI(systemPrompt, userContent, model, stepName) {
        try {
            const response = await axios_1.default.post(this.apiBaseUrl, {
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
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.apiKey}`,
                },
            });
            const data = response.data;
            const content = data.choices[0]?.message?.content || '{}';
            const cleanedContent = this.cleanJson(content);
            let parsed;
            try {
                parsed = JSON.parse(cleanedContent);
                console.log(`[OpenAI Response] ${stepName}:`, JSON.stringify(parsed, null, 2));
            }
            catch (parseError) {
                console.error(`[OpenAI Response] ${stepName}: Failed to parse JSON`, parseError);
                parsed = { error: true };
            }
            return parsed;
        }
        catch (error) {
            let errorMessage = 'Unknown error';
            if (error instanceof Error) {
                errorMessage = error.message;
            }
            else {
                errorMessage = String(error);
            }
            console.error(`[OpenAI Error] ${stepName}:`, errorMessage);
            throw new Error(`${stepName} failed: ${errorMessage}`);
        }
    }
};
exports.NutritionService = NutritionService;
exports.NutritionService = NutritionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], NutritionService);
//# sourceMappingURL=nutrition.service.js.map