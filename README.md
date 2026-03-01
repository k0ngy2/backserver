# NestJS Backend с Prisma ORM и PostgreSQL

Полнофункциональный NestJS backend для управления пользователями с использованием Prisma ORM и PostgreSQL на Supabase.

## 🚀 Быстрый старт

### Требования

- Node.js v18 или выше
- npm
- PostgreSQL база данных на Supabase

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка .env

Отредактируйте `.env` файл и замените `[YOUR-PASSWORD]` на реальный пароль:

```env
DATABASE_URL="postgresql://postgres.zckbevojmrqwijjxnskh:YOUR_PASSWORD@aws-0-us-west-2.pooler.supabase.com:5432/postgres"
```

### 3. Создание таблицы в БД

```bash
npx prisma migrate dev --name init
```

### 4. Запуск сервера

```bash
npm run start:dev
```

Сервер запустится на `http://localhost:4000`

## 📚 Документация

- **[START_HERE.md](START_HERE.md)** - Начните отсюда! 👈
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)** - Полный обзор проекта
- **[QUICK_START.md](QUICK_START.md)** - Быстрый старт и примеры API
- **[SETUP.md](SETUP.md)** - Подробная инструкция установки
- **[api.rest](api.rest)** - Примеры REST запросов

### 🎉 Новая функция: AI-Powered Food Analysis

- **[FOOD_ANALYSIS_SETUP.md](FOOD_ANALYSIS_SETUP.md)** - Инструкция по использованию API анализа питания
- **[FOOD_ANALYSIS_API.md](FOOD_ANALYSIS_API.md)** - Документация API анализа блюд
- **[FOOD_ANALYSIS_IMPLEMENTATION.md](FOOD_ANALYSIS_IMPLEMENTATION.md)** - Детали реализации
- **[PROJECT_STATUS.md](PROJECT_STATUS.md)** - Статус и чек-лист проекта

## 🏗️ Структура проекта

```
src/
├── users/                  # Модуль для работы с пользователями
│   ├── dto/               # Data Transfer Objects
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── users.service.ts   # Бизнес-логика
│   ├── users.controller.ts # REST endpoints
│   └── users.module.ts    # Конфигурация модуля
├── prisma/
│   └── prisma.service.ts  # Сервис БД
├── app.module.ts          # Главный модуль
├── app.controller.ts      # Главный контроллер
├── app.service.ts         # Главный сервис
└── main.ts               # Entry point
```

## 🔌 API Endpoints

### Users

| Метод  | Эндпоинт     | Описание                    |
| ------ | ------------ | --------------------------- |
| GET    | `/users`     | Получить всех пользователей |
| GET    | `/users/:id` | Получить пользователя по ID |
| POST   | `/users`     | Создать нового пользователя |
| PATCH  | `/users/:id` | Обновить пользователя       |
| DELETE | `/users/:id` | Удалить пользователя        |

## 🗄️ Модель данных - User

| Поле     | Тип     | Ограничения                 | Описание                 |
| -------- | ------- | --------------------------- | ------------------------ |
| id       | INT     | PRIMARY KEY, AUTO_INCREMENT | Уникальный идентификатор |
| username | VARCHAR | UNIQUE NOT NULL             | Имя пользователя         |
| age      | INT     | NULL                        | Возраст                  |
| height   | FLOAT   | NULL                        | Рост (см)                |
| weight   | FLOAT   | NULL                        | Вес (кг)                 |
| gender   | VARCHAR | NULL                        | Пол                      |
| goal     | VARCHAR | NULL                        | Цель                     |

## 💻 Примеры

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

### Обновить пользователя

```bash
curl -X PATCH http://localhost:4000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"age": 26}'
```

## 📦 Команды

```bash
# Режим разработки (с hot reload)
npm run start:dev

# Режим debug
npm run start:debug

# Продакшн режим
npm run start:prod

# Запуск тестов
npm run test

# Запуск e2e тестов
npm run test:e2e

# Компиляция проекта
npm run build

# Просмотр БД в UI
npx prisma studio

# Просмотр статуса миграций
npx prisma migrate status

# Создание новой миграции
npx prisma migrate dev --name migration_name
```

## 🛠️ Технологический стек

- **Framework**: NestJS
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL (Supabase)
- **Validation**: class-validator, class-transformer
- **Testing**: Jest, Supertest

## 🔒 Безопасность

- Не коммитьте `.env` файл в git
- Используйте `.env.example` как шаблон
- Для продакшена используйте environment variables на сервере
- Добавьте аутентификацию для защиты endpoints
- Используйте HTTPS в продакшене

## 📝 Добавление новых функций

### Добавить новую таблицу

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

3. Создайте service, controller и DTO

## 🐛 Решение проблем

### "Authentication failed against database server"

Замените `[YOUR-PASSWORD]` на реальный пароль из Supabase

### "Relation \"User\" does not exist"

Запустите миграцию: `npx prisma migrate dev --name init`

### "Port 4000 is already in use"

Используйте другой порт: `PORT=3001 npm run start:dev`

## 📚 Дополнительные ресурсы

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Supabase Documentation](https://supabase.com/docs)

## 📄 Лицензия

MIT

---

**Готово к разработке! 🎉**
