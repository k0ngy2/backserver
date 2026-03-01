# API Документация: Дневник и История запросов

## Обзор системы

Система разделена на две части:

- **Дневник (Diary)** - текущие записи, которые добавил пользователь. Может быть очищен пользователем в любой момент.
- **История (History)** - полная история всех записей, добавленных пользователем. Хранит все когда-либо добавляемые в дневник записи и остается в базе факше после очистки дневника.

## Структура FoodEntry

```typescript
{
  id: number;
  telegramId: string; // ID пользователя в Telegram
  timestamp: Date; // Время добавления записи
  mealName: string; // Название блюда
  calories: number; // Калории
  protein: number; // Белки
  fat: number; // Жиры
  carbs: number; // Углеводы
  mealType: string; // Тип приема: "Завтрак", "Обед", "Ужин", "Перекус"
  isInDiary: boolean; // Находится ли в текущем дневнике (true) или это старая запись (false)
}
```

## Endpoints: Дневник

### 1. Добавить запись в дневник

**POST** `/diary/add-to-diary`

Когда пользователь выбрал "добавить в дневник" в боте, бот отправляет эту информацию на API.

**Request Body:**

```json
{
  "telegramId": "123456789",
  "mealName": "Борщ со сметаной",
  "calories": 250,
  "protein": 10,
  "fat": 8,
  "carbs": 30,
  "mealType": "Обед"
}
```

**Response (201 Created):**

```json
{
  "id": 1,
  "telegramId": "123456789",
  "timestamp": "2026-02-22T10:30:00Z",
  "mealName": "Борщ со сметаной",
  "calories": 250,
  "protein": 10,
  "fat": 8,
  "carbs": 30,
  "mealType": "Обед",
  "isInDiary": true
}
```

### 2. Добавить запись только в историю (без дневника)

**POST** `/diary/continue`

Когда пользователь выбрал "продолжить" в боте. Запись добавится только в историю, но НЕ в текущий дневник.

**Request Body:**

```json
{
  "telegramId": "123456789",
  "mealName": "Салат овощной",
  "calories": 150,
  "protein": 5,
  "fat": 4,
  "carbs": 20,
  "mealType": "Завтрак"
}
```

**Response (201 Created):**

```json
{
  "id": 2,
  "telegramId": "123456789",
  "timestamp": "2026-02-22T09:00:00Z",
  "mealName": "Салат овощной",
  "calories": 150,
  "protein": 5,
  "fat": 4,
  "carbs": 20,
  "mealType": "Завтрак",
  "isInDiary": false
}
```

### 3. Получить текущий дневник

**GET** `/diary/:telegramId`

Получить все записи, которые находятся в текущем дневнике пользователя.

**Example:** `GET /diary/123456789`

**Response (200 OK):**

```json
[
  {
    "id": 1,
    "telegramId": "123456789",
    "timestamp": "2026-02-22T10:30:00Z",
    "mealName": "Борщ со сметаной",
    "calories": 250,
    "protein": 10,
    "fat": 8,
    "carbs": 30,
    "mealType": "Обед",
    "isInDiary": true
  },
  {
    "id": 2,
    "telegramId": "123456789",
    "timestamp": "2026-02-22T08:00:00Z",
    "mealName": "Каша с молоком",
    "calories": 200,
    "protein": 8,
    "fat": 5,
    "carbs": 35,
    "mealType": "Завтрак",
    "isInDiary": true
  }
]
```

### 3. Получить дневник по типу приема пищи

**GET** `/diary/:telegramId/by-type?mealType=Обед`

**Example:** `GET /diary/123456789/by-type?mealType=%D0%9E%D0%B1%D0%B5%D0%B4`

### 4. Получить статистику дневника

**GET** `/diary/:telegramId/stats`

Общая информация о текущем дневнике: сумма калорий, БЖУ и количество блюд.

**Example:** `GET /diary/123456789/stats`

**Response (200 OK):**

```json
{
  "totalCalories": 450,
  "totalProtein": 18,
  "totalFat": 13,
  "totalCarbs": 65,
  "mealCount": 2
}
```

### 5. Очистить дневник

**POST** `/diary/:telegramId/reset`

Данный эндпоинт вызывается когда пользователь хочет завершить период дневника (начать новый день или неделю).
Все текущие записи из дневника переместятся в историю (станут старыми записями).

**Example:** `POST /diary/123456789/reset`

**Response (200 OK):**

```json
{
  "resetCount": 2
}
```

### 6. Удалить запись из дневника

**POST** `/diary/:telegramId/remove/:entryId`

Убрать конкретную запись из дневника, но оставить её в истории.

**Example:** `POST /diary/123456789/remove/1`

**Response (200 OK):**

```json
{
  "id": 1,
  "telegramId": "123456789",
  "timestamp": "2026-02-22T10:30:00Z",
  "mealName": "Борщ со сметаной",
  "calories": 250,
  "protein": 10,
  "fat": 8,
  "carbs": 30,
  "mealType": "Обед",
  "isInDiary": false
}
```

### 7. Добавить запись обратно в дневник

**POST** `/diary/:telegramId/restore/:entryId`

Вернуть запись в дневник, если она была удалена.

**Example:** `POST /diary/123456789/restore/1`

## Endpoints: История

### 1. Получить полную историю

**GET** `/history/:telegramId`

Получить все записи пользователя (как текущие в дневнике, так и старые).

**Example:** `GET /history/123456789`

**Response (200 OK):**

```json
[
  {
    "id": 1,
    "telegramId": "123456789",
    "timestamp": "2026-02-22T10:30:00Z",
    "mealName": "Борщ со сметаной",
    "calories": 250,
    "protein": 10,
    "fat": 8,
    "carbs": 30,
    "mealType": "Обед",
    "isInDiary": true
  },
  {
    "id": 3,
    "telegramId": "123456789",
    "timestamp": "2026-02-21T18:00:00Z",
    "mealName": "Рыба запечённая",
    "calories": 350,
    "protein": 35,
    "fat": 15,
    "carbs": 10,
    "mealType": "Ужин",
    "isInDiary": false
  }
]
```

### 2. Получить историю по типу приема пищи

**GET** `/history/:telegramId/by-type?mealType=Обед`

**Example:** `GET /history/123456789/by-type?mealType=Завтрак`

### 3. Получить историю за период

**GET** `/history/:telegramId/date-range?startDate=2026-02-20&endDate=2026-02-22`

**Query Parameters:**

- `startDate` - начальная дата (ISO format: YYYY-MM-DD)
- `endDate` - конечная дата (ISO format: YYYY-MM-DD)

**Example:** `GET /history/123456789/date-range?startDate=2026-02-20&endDate=2026-02-22`

### 4. Получить статистику полной истории

**GET** `/history/:telegramId/stats`

Общая статистика за все время: сумма калорий, БЖУ, количество записей в дневнике и вне дневника.

**Example:** `GET /history/123456789/stats`

**Response (200 OK):**

```json
{
  "totalCalories": 800,
  "totalProtein": 53,
  "totalFat": 28,
  "totalCarbs": 75,
  "totalMeals": 3,
  "currentDiaryMeals": 2,
  "oldMeals": 1
}
```

### 5. Получить статистику по типам приема пищи

**GET** `/history/:telegramId/meal-type-stats`

Статистика каждого типа приема пищи за всё время.

**Example:** `GET /history/123456789/meal-type-stats`

**Response (200 OK):**

```json
{
  "Завтрак": {
    "count": 10,
    "totalCalories": 2000,
    "totalProtein": 80,
    "totalFat": 50,
    "totalCarbs": 250
  },
  "Обед": {
    "count": 15,
    "totalCalories": 3500,
    "totalProtein": 140,
    "totalFat": 100,
    "totalCarbs": 350
  },
  "Ужин": {
    "count": 12,
    "totalCalories": 2800,
    "totalProtein": 120,
    "totalFat": 80,
    "totalCarbs": 280
  },
  "Перекус": {
    "count": 8,
    "totalCalories": 800,
    "totalProtein": 20,
    "totalFat": 20,
    "totalCarbs": 100
  }
}
```

## Workflow: Как это работает

### Со стороны Telegram бота:

1. **Пользователь отправляет фото блюда или описание**
   - Бот анализирует блюдо через AI (запрос к `/nutrition/analyze`)

2. **Бот получает результат анализа**
   - Отображает рассчитанные калории и БЖУ
   - Предлагает три кнопки:
     - ❌ "Не учитывать" (ничего не происходит, запрос на API не делается)
     - ✅ "Добавить в дневник" (добавит в дневник и историю)
     - ➡️ "Продолжить" (добавит только в историю, без дневника)

3. **Пользователь выбирает "Добавить в дневник"**
   - Бот отправляет `POST /diary/add-to-diary` с данными
   - Запись добавляется в базу с `isInDiary: true`
   - Бот подтверждает: "Блюдо добавлено в дневник"

4. **Или пользователь выбирает "Продолжить"**
   - Бот отправляет `POST /diary/continue` с данными
   - Запись добавляется только в историю с `isInDiary: false`
   - Бот подтверждает: "Запись сохранена в истории"

5. **В конце дня пользователь может:**
   - Просмотреть дневник: `GET /diary/:telegramId`
   - Посмотреть статистику: `GET /diary/:telegramId/stats`
   - Удалить конкретное блюдо: `POST /diary/:telegramId/remove/:entryId`
   - Очистить весь дневник: `POST /diary/:telegramId/reset`

6. **История сохраняет всё:**
   - После очистки дневника записи остаются в базе с `isInDiary: false`
   - `GET /history/:telegramId` показывает все когда-либо добавленные записи
   - `GET /history/:telegramId/stats` показывает общую статистику

## Типы приема пищи

Допустимые значения для поля `mealType`:

- `"Завтрак"`
- `"Обед"`
- `"Ужин"`
- `"Перекус"`

## Error Handling

### 404 Not Found

Если пользователь не найден в системе.

### 400 Bad Request

- Если обязательные поля отсутствуют
- Если `mealType` имеет неправильное значение
- Если значения числовых полей некорректны

### 201 Created

Успешное добавление новой записи

### 200 OK

Успешное выполнение GET, POST запросов на получение/изменение данных
