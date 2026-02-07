# Endpoint анализа питания блюд - Инструкции по использованию

## Установка и запуск

### 1. Получить OpenAI API ключ

1. Перейди на https://platform.openai.com/api-keys
2. Создай или скопируй существующий API ключ
3. Сохрани его в безопасном месте

### 2. Настроить .env файл

Открой файл `.env` в корне проекта и обнови `OPENAI_API_KEY`:

```
DATABASE_URL="postgresql://postgres.zckbevojmrqwijjxnskh:1IvannIvan1.@aws-0-us-west-2.pooler.supabase.com:5432/postgres"
OPENAI_API_KEY=sk-proj-your-actual-openai-api-key-here
```

**ВАЖНО**: Никогда не коммитай .env файл в Git!

### 3. Запусти сервер

```bash
npm run start:dev
```

Сервер запустится на http://localhost:3000

## API Endpoint

### POST /food-analysis/analyze

Анализирует питание блюда по фото или текстовому описанию.

#### Вариант 1: Анализ текстового описания

**Request:**

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Паста Болоньезе со сливочным соусом"
  }'
```

**Response (200 OK):**

```json
{
  "dish": "Паста болонеза",
  "ingredients": [
    {
      "name": "Макароны",
      "amount_g": 150
    },
    {
      "name": "Говяжий фарш",
      "amount_g": 100
    },
    {
      "name": "Томаты",
      "amount_g": 80
    },
    {
      "name": "Сливочный соус",
      "amount_g": 50
    },
    {
      "name": "Пармезан",
      "amount_g": 20
    }
  ],
  "estimated_weight_g": 400,
  "nutrition": {
    "per_100g": {
      "calories": 187.5,
      "protein": 9.2,
      "fat": 8.5,
      "carbs": 18.3
    },
    "total": {
      "calories": 750,
      "protein": 36.8,
      "fat": 34,
      "carbs": 73.2
    }
  }
}
```

#### Вариант 2: Анализ фотографии

**Преобразование фото в Base64 (PowerShell):**

```powershell
$imageBytes = [System.IO.File]::ReadAllBytes("C:\path\to\photo.jpg")
$base64String = [System.Convert]::ToBase64String($imageBytes)
$base64String | Set-Clipboard
```

**Преобразование фото в Base64 (Python):**

```python
import base64

with open('photo.jpg', 'rb') as f:
    base64_string = base64.b64encode(f.read()).decode('utf-8')
    print(base64_string)
```

**Request:**

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "image": "base64_encoded_image_data_here"
  }'
```

## Обработка ошибок

### Ошибка 1: Не указано ни фото, ни текст

**Status**: 400

```json
{
  "statusCode": 400,
  "message": "Either image (base64) or text description is required",
  "error": "Bad Request"
}
```

### Ошибка 2: Указаны оба параметра

**Status**: 400

```json
{
  "statusCode": 400,
  "message": "Provide either image or text, not both",
  "error": "Bad Request"
}
```

### Ошибка 3: OpenAI API ошибка

**Status**: 500

```json
{
  "statusCode": 500,
  "message": "Failed to analyze food nutrition",
  "error": "Internal Server Error",
  "details": "OpenAI API error: Invalid authentication token"
}
```

Если видишь эту ошибку, проверь:

1. `OPENAI_API_KEY` установлен в .env файле
2. API ключ верный и еще не истек
3. API ключ имеет достаточно токенов

### Ошибка 4: Не удалось распознать блюдо

**Status**: 500

```json
{
  "statusCode": 500,
  "message": "Failed to analyze food nutrition",
  "error": "Internal Server Error",
  "details": "AI unable to analyze food from provided input"
}
```

Решение: Предоставь более четкое описание или качественное фото блюда.

## Технические детали

### Модели OpenAI

- **Текстовый анализ** (gpt-4o-mini): Анализирует текстовое описание блюда
- **Анализ фото** (gpt-4o): Распознает блюдо по изображению
- **Валидация** (gpt-4o): Проверяет и исправляет расчеты

### Pipeline обработки

1. **Определение типа входа**: Система проверяет, является ли входом текст или фото
2. **Анализ**: Соответствующая модель анализирует входные данные
3. **Валидация**: Гарантирует точность расчетов выведенных данных
4. **Возврат результата**: Структурированный JSON с полной информацией о питании

### Точность расчетов

Система:

- Использует справочные данные БЖУ для каждого ингредиента
- Рассчитывает содержание питательных веществ в 100g и для всего блюда
- Проверяет логическую согласованность результатов

## Дополнительные примеры

### Рецепты для тестирования

```
"Омлет из 3 яиц со сливочным маслом"
"Паста примавера с оливковым маслом"
"Борщ украинский со сметаной"
"Салат Цезарь с курицей"
"Шоколадный торт со взбитыми сливками"
"Стейк средней прожарки с картофелем фри"
"Преса из овощей и тофу"
"Каша гречневая с молоком"
```

## Варианты расширения функционала

1. **Сохранение истории анализа**
   - Добавить таблицу в БД для сохранения анализов
   - Привязать к User model

2. **Сравнение блюд**
   - Показывать калорийность в сравнении с дневными нормами
   - Рекомендации по питанию

3. **Диетические предпочтения**
   - Учитывать аллергии пользователя
   - Фильтровать рецепты по диете

4. **Реальное время**
   - Веб-интерфейс для анализа
   - Интеграция с мобильным приложением

## Лимиты и стоимость

- **gpt-4o**: $0.005 за 1K input tokens, $0.015 за 1K output tokens
- **gpt-4o-mini**: $0.15 за 1M input tokens, $0.60 за 1M output tokens

Для 1 анализа примерно:

- Текстовый анализ: ~0.002-0.005 USD
- Анализ фото: ~0.01-0.02 USD
- Валидация: ~0.002-0.005 USD

**Итого за анализ: ~0.015-0.03 USD**

## Помощь и поддержка

Если возникают проблемы:

1. Проверь логи сервера на терминале
2. Убедись, что API ключ корректный
3. Попробуй более простое описание (например, просто "паста")
4. Проверь формат JSON в запросе
5. Убедись, что в системе есть интернет-соединение

---

**Дата создания**: 2024
**Версия API**: 1.0
