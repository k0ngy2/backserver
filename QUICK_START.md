# Инструкция по использованию NestJS Backend

## 🚀 Быстрый старт

### 1. Замена пароля БД

Откройте файл `.env` и замените `[YOUR-PASSWORD]` на реальный пароль из Supabase:

```env
DATABASE_URL="postgresql://postgres.zckbevojmrqwijjxnskh:YOUR_ACTUAL_PASSWORD@aws-0-us-west-2.pooler.supabase.com:5432/postgres"
```

### 2. Создание таблицы в БД

После замены пароля, запустите миграцию:

```bash
npx prisma migrate dev --name init
```

Это создаст таблицу `User` с нужными полями.

### 3. Запуск приложения

```bash
npm run start:dev
```

Сервер запустится на `http://localhost:4000`

## 📋 API Примеры

### Создать пользователя

```bash
curl -X POST http://localhost:4000/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "age": 25,
    "height": 180.5,
    "weight": 75.2,
    "gender": "male",
    "goal": "gain_muscle"
  }'
```

### Получить всех пользователей

```bash
curl http://localhost:4000/users
```

### Получить пользователя по ID

```bash
curl http://localhost:4000/users/1
```

### Обновить пользователя

```bash
curl -X PATCH http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "age": 26,
    "weight": 76.5
  }'
```

### Удалить пользователя

```bash
curl -X DELETE http://localhost:3000/users/1
```

## 🛠️ Полезные команды

```bash
# Режим разработки с hot reload
npm run start:dev

# Режим debug
npm run start:debug

# Продакшн режим
npm run start:prod

# Запуск тестов
npm run test

# Просмотр БД в UI
npx prisma studio

# Просмотр статуса миграций
npx prisma migrate status

# Сброс БД (осторожно!)
npx prisma migrate reset

# Генерация типов из схемы (при необходимости)
npx prisma generate
```

## 📊 Структура таблицы User

| Поле     | Тип     | Обязательное | Примечание                    |
| -------- | ------- | ------------ | ----------------------------- |
| id       | INT     | Да           | Автоинкремент, первичный ключ |
| username | VARCHAR | Да           | Уникальное поле               |
| age      | INT     | Нет          |                               |
| height   | FLOAT   | Нет          | В сантиметрах                 |
| weight   | FLOAT   | Нет          | В килограммах                 |
| gender   | VARCHAR | Нет          |                               |
| goal     | VARCHAR | Нет          |                               |

## ⚠️ Частые ошибки и решения

### Ошибка: "Authentication failed against database server"

**Причина:** Неверный пароль в `DATABASE_URL`

**Решение:**

1. Откройте Supabase консоль
2. Перейдите в Project Settings → Database
3. Скопируйте правильный connection string
4. Замените пароль в `.env` файле

### Ошибка: "Relation \"User\" does not exist"

**Причина:** Миграция не была применена к БД

**Решение:**

```bash
npx prisma migrate dev --name init
```

### Ошибка при компиляции: "Cannot find module '@prisma/client'"

**Причина:** Prisma Client не был сгенерирован

**Решение:**

```bash
npx prisma generate
npm run build
```

### Ошибка: "Port 3000 is already in use"

**Решение:** Используйте другой порт

```bash
PORT=3001 npm run start:dev
```

## 🔒 Безопасность

- Никогда не коммитьте `.env` файл в git
- Используйте `.env.example` для документирования необходимых переменных
- Для продакшена используйте безопасный способ хранения секретов

## 📚 Дополнительные ресурсы

- [NestJS Документация](https://docs.nestjs.com/)
- [Prisma Документация](https://www.prisma.io/docs/)
- [Supabase Документация](https://supabase.com/docs)
- [PostgreSQL](https://www.postgresql.org/docs/)

## 📝 Добавление новых моделей

Если нужно добавить новую таблицу:

1. Добавьте модель в `prisma/schema.prisma`:

```prisma
model Post {
  id    Int     @id @default(autoincrement())
  title String
  content String
}
```

2. Создайте миграцию:

```bash
npx prisma migrate dev --name add_post_model
```

3. Создайте service, controller и DTO по примеру `users`

## 💡 Советы по разработке

- Используйте Prisma Studio для просмотра и редактирования данных:

  ```bash
  npx prisma studio
  ```

- Проверяйте типы TypeScript при разработке
- Используйте class-validator для валидации входных данных
- Тестируйте API с помощью Postman или Insomnia

## 🎯 Следующие шаги

1. Добавьте аутентификацию (JWT, OAuth)
2. Добавьте логирование
3. Добавьте обработку ошибок
4. Добавьте документацию Swagger/OpenAPI
5. Настройте CORS если нужна фронтенд интеграция
