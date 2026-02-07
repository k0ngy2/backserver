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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NutritionController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nutrition_service_1 = require("./nutrition.service");
const analyze_food_dto_1 = require("./dto/analyze-food.dto");
let NutritionController = class NutritionController {
    nutritionService;
    constructor(nutritionService) {
        this.nutritionService = nutritionService;
    }
    async analyzeFoodNutrition(dto, queryText, queryImageUrl, mode = 'test') {
        const imageUrl = dto?.imageUrl || queryImageUrl;
        const text = dto?.text || queryText;
        if (mode !== 'deployment' && mode !== 'test') {
            throw new common_1.BadRequestException('Invalid mode. Use "deployment" (gpt-4o) or "test" (gpt-4o-mini). Default is "test".');
        }
        if (!imageUrl && !text) {
            throw new common_1.BadRequestException('Either imageUrl or text description is required. Use ?imageUrl=https://... or send JSON body: {"imageUrl": "https://..."}');
        }
        try {
            let analysis;
            if (imageUrl && text) {
                analysis = await this.nutritionService.analyzePhotoWithText(imageUrl, text, mode);
            }
            else if (imageUrl) {
                analysis = await this.nutritionService.analyzePhoto(imageUrl, mode);
            }
            else if (text) {
                analysis = await this.nutritionService.analyzeText(text, mode);
            }
            else {
                throw new common_1.BadRequestException('No valid input provided');
            }
            return analysis;
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException) {
                throw error;
            }
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            throw new common_1.InternalServerErrorException({
                message: 'Failed to analyze food nutrition',
                details: errorMessage,
            });
        }
    }
};
exports.NutritionController = NutritionController;
__decorate([
    (0, common_1.Post)('analyze'),
    (0, swagger_1.ApiOperation)({
        summary: 'Анализ питания продукта',
        description: 'Анализирует фотографию, текстовое описание или комбинацию (imageUrl+text) и возвращает полную информацию о питательной ценности. Если передать оба параметра (imageUrl и text), сначала анализируется фото, потом результат корректируется на основе текста пользователя.',
    }),
    (0, swagger_1.ApiBody)({
        type: analyze_food_dto_1.AnalyzeFoodDto,
        description: 'Отправьте imageUrl, text или оба параметра (imageUrl+text для трёхэтапного анализа: фото → коррекция → валидация)',
        required: false,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'text',
        type: String,
        required: false,
        description: 'Текстовое описание или уточнение продукта (вместе с imageUrl или отдельно)',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'imageUrl',
        type: String,
        required: false,
        description: 'URL изображения продукта (вместе с text для комбинированного анализа или отдельно). Поддерживает HTTPS URL',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'mode',
        type: String,
        required: false,
        enum: ['test', 'deployment'],
        description: 'Режим API: "test" (gpt-4o-mini, быстро, дешево) или "deployment" (gpt-4o, точнее). По умолчанию: "test"',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Успешный анализ питания',
        type: analyze_food_dto_1.AnalyzeFoodResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Ошибка валидации входных данных',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Ошибка при анализе (проблема с OpenAI или парсингом)',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Query)('text')),
    __param(2, (0, common_1.Query)('imageUrl')),
    __param(3, (0, common_1.Query)('mode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analyze_food_dto_1.AnalyzeFoodDto, String, String, String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "analyzeFoodNutrition", null);
exports.NutritionController = NutritionController = __decorate([
    (0, common_1.Controller)('food-analysis'),
    (0, swagger_1.ApiTags)('food'),
    __metadata("design:paramtypes", [nutrition_service_1.NutritionService])
], NutritionController);
//# sourceMappingURL=nutrition.controller.js.map