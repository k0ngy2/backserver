# NestJS Backend с Prisma ORM

Это NestJS приложение с интеграцией Prisma ORM для работы с PostgreSQL базой данных на Supabase.

## Требования

- Node.js (v18 или выше)
- npm
- PostgreSQL база данных на Supabase

## Структура проекта

```
src/
├── users/              # Модуль для управления пользователями
│   ├── dto/            # Data Transfer Objects
│   ├── users.service.ts
│   ├── users.controller.ts
│   └── users.module.ts
├── prisma/
│   └── prisma.service.ts
├── app.module.ts
├── app.controller.ts
├── app.service.ts
└── main.ts
prisma/
├── schema.prisma       # Prisma модель данных
└── migrations/         # История миграций
```

## Установка и настройка

### 1. Установите зависимости

```bash
npm install
```

### 2. Настройте переменные окружения

Отредактируйте файл `.env` и замените placeholder пароль на реальный:

```env
DATABASE_URL="postgresql://postgres.zckbevojmrqwijjxnskh:[YOUR-PASSWORD]@aws-0-us-west-2.pooler.supabase.com:5432/postgres"
```

### 3. Создайте миграцию и примените ее к БД

```bash
npx prisma migrate dev --name init
```

Это создаст таблицу `User` в вашей базе данных.

### 4. (Опционально) Просмотрите данные в БД

```bash
npx prisma studio
```

## Запуск приложения

### Режим разработки

```bash
npm run start:dev
```

Приложение будет доступно по адресу `http://localhost:4000`

### Продакшн режим

```bash
npm run build
npm run start:prod
```

## API Endpoints

### Users API

#### Получить всех пользователей

```
GET /users
```

Ответ:

```json
[
  {
    "id": 1,
    "username": "john_doe",
    "age": 25,
    "height": 180.5,
    "weight": 75.2,
    "gender": "male",
    "goal": "gain_muscle"
  }
]
```

#### Получить пользователя по ID

```
GET /users/:id
```

#### Создать нового пользователя

```
POST /users
Content-Type: application/json

{
  "username": "john_doe",
  "age": 25,
  "height": 180.5,
  "weight": 75.2,
  "gender": "male",
  "goal": "gain_muscle"
}
```

Ответ:

```json
{
  "id": 1,
  "username": "john_doe",
  "age": 25,
  "height": 180.5,
  "weight": 75.2,
  "gender": "male",
  "goal": "gain_muscle"
}
```

#### Обновить пользователя

```
PATCH /users/:id
Content-Type: application/json

{
  "age": 26,
  "weight": 76.5
}
```

#### Удалить пользователя

```
DELETE /users/:id
```

## Модель данных User

| Поле     | Тип     | Описание                                 |
| -------- | ------- | ---------------------------------------- |
| id       | Int     | Уникальный идентификатор (автоинкремент) |
| username | String  | Уникальное имя пользователя              |
| age      | Int?    | Возраст пользователя (опционально)       |
| height   | Float?  | Рост в сантиметрах (опционально)         |
| weight   | Float?  | Вес в килограммах (опционально)          |
| gender   | String? | Пол пользователя (опционально)           |
| goal     | String? | Цель пользователя (опционально)          |

## Технологический стек

- **Framework**: NestJS
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Validation**: class-validator, class-transformer

## Команды

```bash
# Запуск в режиме разработки с hot reload
npm run start:dev

# Запуск в режиме debug
npm run start:debug

# Запуск в продакшн режиме
npm run start:prod

# Запуск тестов
npm run test

# Запуск e2e тестов
npm run test:e2e

# Генерация Prisma Client
npx prisma generate

# Открыть Prisma Studio
npx prisma studio

# Создать миграцию
npx prisma migrate dev --name <migration_name>

# Просмотр статуса миграций
npx prisma migrate status

# Откатить миграцию
npx prisma migrate resolve --rolled-back <migration_name>
```

## Решение проблем

### Ошибка "Authentication failed against database server"

Это означает, что пароль в `DATABASE_URL` неверный. Убедитесь, что вы:

1. Скопировали правильный connection string из Supabase консоли
2. Заменили `[YOUR-PASSWORD]` на реальный пароль

### Проблемы с миграциями

Если возникли проблемы с миграциями, попробуйте:

```bash
npx prisma migrate resolve --rolled-back init
npx prisma migrate dev --name init
```

## Дополнительные ресурсы

- [NestJS документация](https://docs.nestjs.com)
- [Prisma документация](https://www.prisma.io/docs)
- [Supabase документация](https://supabase.com/docs)

## Лицензия

MIT
