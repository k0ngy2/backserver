# 🎯 Начните отсюда!

## 📌 Что вам нужно сделать прямо сейчас:

### 1️⃣ Откройте файл `.env` и замените пароль

```env
DATABASE_URL="postgresql://postgres.zckbevojmrqwijjxnskh:ВАШЕ_РЕАЛЬНОЕ_ПАРОЛЬ@aws-0-us-west-2.pooler.supabase.com:5432/postgres"
```

Пароль найдите в Supabase консоли: Project Settings → Database → Connection string

### 2️⃣ Создайте таблицу в БД

```bash
npx prisma migrate dev --name init
```

### 3️⃣ Запустите сервер

```bash
npm run start:dev
```

Сервер будет доступен на `http://localhost:3000`

---

## 📚 Документация

| Документ                | Описание                                                             |
| ----------------------- | -------------------------------------------------------------------- |
| **PROJECT_OVERVIEW.md** | Полный обзор проекта и структура                                     |
| **SETUP.md**            | Детальная инструкция установки                                       |
| **QUICK_START.md**      | Быстрый старт и примеры                                              |
| **api.rest**            | Примеры REST запросов (откройте в VS Code с расширением REST Client) |

---

## 🧪 Протестировать API

### Способ 1: Использовать VS Code расширение REST Client

1. Установите расширение "REST Client" от Huachao Mao
2. Откройте файл `api.rest`
3. Нажимайте на "Send Request" для каждого запроса

### Способ 2: Использовать curl

```bash
# Создать пользователя
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"username":"test_user","age":25}'

# Получить всех пользователей
curl http://localhost:3000/users
```

### Способ 3: Использовать Postman

1. Импортируйте эндпоинты из `api.rest`
2. Или создайте вручную POST запрос на `http://localhost:3000/users`

---

## 🗄️ Работа с БД

### Просмотреть данные визуально

```bash
npx prisma studio
```

### Просмотреть статус миграций

```bash
npx prisma migrate status
```

### Сбросить БД (⚠️ удаляет все данные!)

```bash
npx prisma migrate reset
```

---

## 🚀 Команды разработки

```bash
# Запуск в режиме разработки (с hot reload)
npm run start:dev

# Запуск в режиме debug
npm run start:debug

# Запуск в продакшн режиме
npm run start:prod

# Запуск тестов
npm run test

# Запуск e2e тестов
npm run test:e2e

# Компиляция проекта
npm run build

# Генерация Prisma Client
npx prisma generate
```

---

## 🏗️ Структура проекта

```
src/
├── users/              # Модуль для работы с пользователями
│   ├── dto/            # Data Transfer Objects (валидация)
│   ├── users.service.ts    # Бизнес-логика
│   ├── users.controller.ts  # REST endpoints
│   └── users.module.ts     # Конфигурация модуля
├── prisma/
│   └── prisma.service.ts   # Сервис БД
├── app.module.ts       # Главный модуль приложения
└── main.ts            # Entry point
```

---

## 🔌 API Endpoints

### GET /users

Получить всех пользователей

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

### POST /users

Создать нового пользователя

Запрос:

```json
{
  "username": "john_doe",
  "age": 25,
  "height": 180.5,
  "weight": 75.2,
  "gender": "male",
  "goal": "gain_muscle"
}
```

### GET /users/:id

Получить пользователя по ID

### PATCH /users/:id

Обновить пользователя

Запрос:

```json
{
  "age": 26,
  "weight": 76.5
}
```

### DELETE /users/:id

Удалить пользователя

---

## ✨ Технологический стек

- **NestJS** - Framework для Node.js
- **TypeScript** - Type-safe JavaScript
- **Prisma** - ORM для БД
- **PostgreSQL** - Реляционная БД
- **Supabase** - PostgreSQL как сервис
- **class-validator** - Валидация данных
- **class-transformer** - Трансформация DTO

---

## ❓ Частые вопросы

### Q: Как добавить новую таблицу?

A: Добавьте модель в `prisma/schema.prisma`, затем запустите:

```bash
npx prisma migrate dev --name add_new_table
```

### Q: Как сбросить пароль БД?

A: В Supabase консоли Project Settings → Database → Reset password

### Q: Как деплоить проект?

A: Используйте любой Node.js хостинг (Heroku, Railway, Vercel, и т.д.)

### Q: Как добавить аутентификацию?

A: Установите `@nestjs/jwt` и `passport`, затем добавьте guard

### Q: Как добавить Swagger документацию?

A: Установите `@nestjs/swagger`, см. документацию NestJS

---

## ⚠️ Важно!

- Никогда не коммитьте `.env` файл в git
- Используйте `.env.example` как шаблон
- В продакшене используйте environment variables на сервере
- Регулярно обновляйте зависимости: `npm update`

---

## 🎓 Дальнейшее обучение

- [NestJS Official Docs](https://docs.nestjs.com/)
- [Prisma Official Docs](https://www.prisma.io/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RESTful API Best Practices](https://restfulapi.net/)

---

**Успехов в разработке! 🚀**

Если возникнут проблемы, проверьте:

1. `.env` файл содержит правильный пароль
2. БД доступна из вашей сети
3. Порт 3000 не занят другим приложением
4. Все зависимости установлены: `npm install`
