# Анализ питания блюд 🍽️ - Интеграция OpenAI

## Что было создано

Новый полнофункциональный endpoint для анализа питания блюд с использованием OpenAI API.

### 📁 Новые файлы

1. **src/nutrition/nutrition.service.ts**
   - Основной сервис для работы с OpenAI API
   - 3 метода анализа: фото, текст, валидация
   - Интеграция с GPT-4o и GPT-4o-mini

2. **src/nutrition/nutrition.controller.ts**
   - REST контроллер с endpoint `POST /food-analysis/analyze`
   - Валидация входных данных (текст или фото)
   - Обработка ошибок

3. **src/nutrition/nutrition.module.ts**
   - NestJS модуль для организации функционала
   - Экспорт сервиса и контроллера

4. **src/nutrition/dto/analyze-food.dto.ts**
   - DTO классы для запросов и ответов
   - Структура для входных данных (текст/фото)
   - Структура для выходных данных (питание)

5. **src/nutrition/constants/prompts.ts**
   - 3 системных prompt для GPT модели:
     - PROMPT_PHOTO_SYSTEM: для анализа фотографий
     - PROMPT_TEXT_SYSTEM: для анализа текстовых описаний
     - PROMPT_VALIDATOR_SYSTEM: для валидации расчетов

6. **FOOD_ANALYSIS_SETUP.md**
   - Полная инструкция по использованию API
   - Примеры curl запросов
   - Описание ошибок и их решения

7. **FOOD_ANALYSIS_API.md**
   - Краткая документация по API
   - Примеры запросов и ответов
   - Инструкции по преобразованию фото

## 🚀 Как использовать

### 1. Установи OpenAI API ключ

```bash
# Отредактируй .env файл
OPENAI_API_KEY=sk-proj-your-key-here
```

### 2. Запусти сервер

```bash
npm run start:dev
```

### 3. Отправь запрос

**Текстовый анализ:**

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "Паста Болоньезе со сливочным соусом"}'
```

**Анализ фотографии:**

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"image": "base64_encoded_image"}'
```

## 📊 Структура ответа

```json
{
  "dish": "Название блюда",
  "ingredients": [
    { "name": "Курица", "amount_g": 120 },
    { "name": "Масло", "amount_g": 20 }
  ],
  "estimated_weight_g": 350,
  "nutrition": {
    "per_100g": {
      "calories": 195.7,
      "protein": 18.5,
      "fat": 10.2,
      "carbs": 8.9
    },
    "total": {
      "calories": 685,
      "protein": 65,
      "fat": 35,
      "carbs": 31
    }
  }
}
```

## 🔧 Технические детали

- **Framework**: NestJS 11.x
- **ORM**: Prisma 5.22.0
- **Database**: PostgreSQL (Supabase)
- **OpenAI Models**:
  - gpt-4o (для фото)
  - gpt-4o-mini (для текста)
- **HTTP Client**: axios

## ⚙️ Pipeline обработки

```
User Input (text/photo)
        ↓
Type Detection (text or image?)
        ↓
AI Analysis (gpt-4o or gpt-4o-mini)
        ↓
Validation (gpt-4o validator)
        ↓
Return Structured JSON
```

## 📝 Что реализовано

✅ Анализ текстовых описаний блюд
✅ Анализ фотографий продуктов
✅ Автоматическое определение рецепта
✅ Расчет калорийности (total + per 100g)
✅ Расчет БЖУ (белки, жиры, углеводы)
✅ 3-этапная валидация результатов
✅ Полная обработка ошибок
✅ Документация API

## 📦 Установленные зависимости

```
axios@^1.7.x - для HTTP запросов к OpenAI API
openai@^4.x - содержит типы (не используется напрямую SDK)
```

## 🛠️ Конфигурация

**src/app.module.ts** обновлен:

- Добавлен импорт `NutritionModule`
- NutritionModule экспортирует сервис для потенциального использования в других модулях

**package.json**:

- Добавлены зависимости axios и openai
- Может потребоваться `npm audit fix` для исправления уязвимостей

**Environment Variables (.env)**:

- Добавлена `OPENAI_API_KEY` (требует установки актуального ключа)

## 🎯 Следующие шаги (опционально)

1. **Сохранение результатов анализа**

   ```
   Создать модель FoodAnalysis в Prisma
   Связать с User моделью
   Хранить историю анализов
   ```

2. **Интеграция с User**

   ```
   Добавить поле в User для сохранения любимых блюд
   Рекомендации на основе истории анализов
   ```

3. **Веб-интерфейс**

   ```
   React/Vue фронтенд
   Загрузка фото из браузера
   Визуализация информации о питании
   ```

4. **Кеширование результатов**
   ```
   Redis для кеширования популярных блюд
   Ускорение повторных запросов
   ```

## 🔐 Важно!

- **Никогда** не коммитай .env файл с реальным API ключом в Git
- Используй .env.example для документирования требуемых переменных окружения
- Регулярно проверяй использование OpenAI API для контроля стоимости

## 📚 Дополнительная информация

Смотри:

- [FOOD_ANALYSIS_SETUP.md](FOOD_ANALYSIS_SETUP.md) - Полная инструкция
- [FOOD_ANALYSIS_API.md](FOOD_ANALYSIS_API.md) - API документация
- [src/nutrition/constants/prompts.ts](src/nutrition/constants/prompts.ts) - System prompts
- Официальная документация: https://platform.openai.com/docs

---

**Статус**: ✅ Готово к использованию
**Дата**: 2024
**Версия**: 1.0
