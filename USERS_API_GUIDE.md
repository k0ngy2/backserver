# Руководство по использованию Users API

## Описание

API для управления профилями пользователей с поддержкой сохранения их физических параметров и целей по питанию.

## Структура пользователя

```json
{
  "id": 1,
  "telegramId": "123456789",
  "age": 30,
  "height": 180,
  "weight": 75,
  "gender": "М",
  "goal": "Похудение"
}
```

### Поля:

- **telegramId** (обязательно) - Telegram ID пользователя (уникальный идентификатор)
- **age** (опционально) - Возраст (число лет)
- **height** (опционально) - Рост в сантиметрах
- **weight** (опционально) - Вес в килограммах
- **gender** (опционально) - Пол: "М" (мужской) или "Ж" (женский)
- **goal** (опционально) - Цель:
  - "Похудение"
  - "Поддержка"
  - "Набор"

---

## Эндпоинты

### 1. Создать нового пользователя

**POST** `/users`

#### Запрос:

```json
{
  "telegramId": "123456789",
  "age": 30,
  "height": 180,
  "weight": 75,
  "gender": "М",
  "goal": "Похудение"
}
```

#### Ответ (201):

```json
{
  "id": 1,
  "telegramId": "123456789",
  "age": 30,
  "height": 180,
  "weight": 75,
  "gender": "М",
  "goal": "Похудение"
}
```

#### Примеры с curl:

```bash
curl -X POST http://localhost:4000/users \
  -H "Content-Type: application/json" \
  -d '{
    "telegramId": "123456789",
    "age": 30,
    "height": 180,
    "weight": 75,
    "gender": "М",
    "goal": "Похудение"
  }'
```

---

### 2. Получить пользователя по Telegram ID

**GET** `/users/by-telegram/{telegramId}`

#### Параметры:

- `telegramId` (path parameter) - Telegram ID пользователя

#### Ответ (200):

```json
{
  "id": 1,
  "telegramId": "123456789",
  "age": 30,
  "height": 180,
  "weight": 75,
  "gender": "М",
  "goal": "Похудение"
}
```

#### Примеры с curl:

```bash
curl http://localhost:4000/users/by-telegram/123456789
```

---

### 3. Получить пользователя по Database ID

**GET** `/users/{id}`

#### Параметры:

- `id` (path parameter) - ID пользователя в БД

#### Ответ (200):

```json
{
  "id": 1,
  "telegramId": "123456789",
  "age": 30,
  "height": 180,
  "weight": 75,
  "gender": "М",
  "goal": "Похудение"
}
```

#### Примеры с curl:

```bash
curl http://localhost:4000/users/1
```

---

### 4. Получить список всех пользователей

**GET** `/users`

#### Ответ (200):

```json
[
  {
    "id": 1,
    "telegramId": "123456789",
    "age": 30,
    "height": 180,
    "weight": 75,
    "gender": "М",
    "goal": "Похудение"
  },
  {
    "id": 2,
    "telegramId": "987654321",
    "age": 25,
    "height": 170,
    "weight": 65,
    "gender": "Ж",
    "goal": "Набор"
  }
]
```

#### Примеры с curl:

```bash
curl http://localhost:4000/users
```

---

### 5. Обновить профиль пользователя

**PATCH** `/users/{id}`

#### Параметры:

- `id` (path parameter) - ID пользователя в БД

#### Запрос (обновить можно любые поля):

```json
{
  "age": 31,
  "weight": 73,
  "goal": "Поддержка"
}
```

#### Ответ (200):

```json
{
  "id": 1,
  "telegramId": "123456789",
  "age": 31,
  "height": 180,
  "weight": 73,
  "gender": "М",
  "goal": "Поддержка"
}
```

#### Примеры с curl:

```bash
curl -X PATCH http://localhost:4000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "weight": 73,
    "goal": "Поддержка"
  }'
```

---

### 6. Удалить пользователя

**DELETE** `/users/{id}`

#### Параметры:

- `id` (path parameter) - ID пользователя в БД

#### Ответ (200):

```json
{
  "id": 1,
  "telegramId": "123456789",
  "age": 31,
  "height": 180,
  "weight": 73,
  "gender": "М",
  "goal": "Поддержка"
}
```

#### Примеры с curl:

```bash
curl -X DELETE http://localhost:4000/users/1
```

---

## Валидация данных

### Gender (Пол)

Допустимые значения:

- `"М"` - мужской
- `"Ж"` - женский

### Goal (Цель)

Допустимые значения:

- `"Похудение"` - потеря веса
- `"Поддержка"` - поддержание текущего веса
- `"Набор"` - набор мышечной массы

Если передать некорректное значение для gender или goal, API вернет ошибка 400 Bad Request.

---

## Обработка ошибок

API запрограммирован на предсказуемую обработку ошибочных ситуаций. Все операции с несуществующими пользователями будут выбрасывать исключение `NotFoundException` с информативным сообщением об ошибке.

### Случай: Пользователь не найден

Если вы пытаетесь получить, обновить или удалить пользователя, который не существует, API вернет:

**HTTP Status:** `404 Not Found`

**Response Body:**

```json
{
  "message": "Пользователь с ID 999 не найден",
  "error": "Not Found",
  "statusCode": 404
}
```

или при поиске по Telegram ID:

```json
{
  "message": "Пользователь с Telegram ID 000000 не найден",
  "error": "Not Found",
  "statusCode": 404
}
```

### Чем это полезно?

✅ **Предсказуемость** - Ваше приложение всегда получает понятное сообщение об ошибке  
✅ **Безопасность** - Исключаются случайные ошибки при работе с несуществующими пользователями  
✅ **Легче дебаг** - Четкие сообщения об ошибке помогают быстро найти проблему  
✅ **Graceful Error Handling** - Ваш код может обработать исключение корректно

### Пример обработки ошибок на Python:

```python
import requests

telegram_id = "999999"  # Несуществующий пользователь

try:
    response = requests.get(
        f'http://localhost:4000/users/by-telegram/{telegram_id}'
    )
    response.raise_for_status()  # Выбрасит исключение при 4xx или 5xx
    user_data = response.json()
    print(f"Пользователь найден: {user_data}")

except requests.exceptions.HTTPError as e:
    if e.response.status_code == 404:
        print(f"Пользователь не найден: {e.response.json()['message']}")
    else:
        print(f"Ошибка сервера: {e}")

except requests.exceptions.RequestException as e:
    print(f"Ошибка подключения: {e}")
```

### Какие операции вызывают 404?

| Операция                                  | Условие                                         |
| ----------------------------------------- | ----------------------------------------------- |
| **GET** `/users/by-telegram/{telegramId}` | Пользователь с таким `telegramId` не существует |
| **GET** `/users/{id}`                     | Пользователь с таким `id` не существует         |
| **PATCH** `/users/{id}`                   | Пользователь с таким `id` не существует         |
| **DELETE** `/users/{id}`                  | Пользователь с таким `id` не существует         |

---

## Примеры использования в Telegram боте

### Создание профиля при регистрации:

```python
# Пример на Python
import requests

telegram_id = message.from_user.id
response = requests.post('http://localhost:4000/users', json={
    'telegramId': str(telegram_id),
    'age': 30,
    'height': 180,
    'weight': 75,
    'gender': 'М',
    'goal': 'Похудение'
})
```

### Получение профиля пользователя:

```python
response = requests.get(f'http://localhost:4000/users/by-telegram/{telegram_id}')
user_data = response.json()
```

### Обновление веса пользователя:

```python
# Сначала получаем ID пользователя в БД
user = requests.get(f'http://localhost:4000/users/by-telegram/{telegram_id}').json()
user_id = user['id']

# Затем обновляем его вес
requests.patch(f'http://localhost:4000/users/{user_id}', json={
    'weight': 72
})
```

---

## Коды ответов

- **201** - Пользователь успешно создан
- **200** - Успешный запрос, данные получены/обновлены/удалены
- **400** - Ошибка валидации (неправильные данные)
- **404** - Пользователь не найден
- **503** - База данных временно недоступна (потеря соединения)
- **500** - Ошибка сервера

### StatusCode 503 - Ошибка подключения к БД

Если SQL база данных временно недоступна (например, соединение закрыто после периода неактивности), API вернет:

**HTTP Status:** `503 Service Unavailable`

**Response Body:**

```json
{
  "statusCode": 503,
  "message": "База данных временно недоступна. Пожалуйста, повторите попытку через несколько секунд.",
  "error": "Service Unavailable",
  "path": "/users/by-telegram/123456789"
}
```

**Что делать:**

- ✅ Повторите запрос через 1-2 секунды
- ✅ Реализуйте логику retries в клиентском коде
- ✅ Используйте exponential backoff для повторных попыток

**Пример с retry логикой на Python:**

```python
import requests
import time

def get_user_with_retry(telegram_id, max_retries=3, delay=1):
    """
    Получить пользователя с автоматическими повторными попытками
    при ошибке подключения к БД
    """
    for attempt in range(max_retries):
        try:
            response = requests.get(
                f'http://localhost:4000/users/by-telegram/{telegram_id}'
            )

            if response.status_code == 200:
                return response.json()

            elif response.status_code == 503:
                # БД недоступна, попробуем позже
                if attempt < max_retries - 1:
                    wait_time = delay * (2 ** attempt)  # exponential backoff
                    print(f"БД недоступна. Повтор через {wait_time}сек...")
                    time.sleep(wait_time)
                    continue
                else:
                    raise Exception("БД недоступна после нескольких попыток")

            elif response.status_code == 404:
                raise Exception(f"Пользователь не найден: {response.json()['message']}")

            else:
                raise Exception(f"Ошибка {response.status_code}: {response.text}")

        except requests.exceptions.RequestException as e:
            # Ошибка сети - также пробуем повторить
            if attempt < max_retries - 1:
                wait_time = delay * (2 ** attempt)
                print(f"Ошибка сети: {e}. Повтор через {wait_time}сек...")
                time.sleep(wait_time)
                continue
            else:
                raise

# Использование
try:
    user = get_user_with_retry("123456789")
    print(f"✅ Пользователь найден: {user}")
except Exception as e:
    print(f"❌ Ошибка: {e}")
```

---

## Инструкции для запуска миграции БД

После обновления кода, вам нужно запустить миграцию Prisma для обновления схемы БД:

```bash
npx prisma migrate dev --name change_username_to_telegramId
```

Это создаст новую миграцию и применит изменения к БД.

Если возникли конфликты, можно выполнить полный сброс (только для dev!):

```bash
npx prisma migrate reset
```

---

## Swagger документация

Все эндпоинты полностью документированы в Swagger. Перейдите в браузер:

```
http://localhost:4000/api
```
