# 📚 Swagger документация для API Рефераллов

## ✅ Что было добавлено

### 1. **@ApiTags('referrals')**

- Все эндпоинты рефераллов сгруппированы в одну категорию в Swagger UI

### 2. **Добавлены DTO с примерами**

#### ReferralResponseDto

```typescript
{
  telegramId: '111111111',
  referralCode: '87654321',
  usedReferralCode: '12345678',
  referralsCount: 5,
  paymentsCount: 2,
  bonusAccrued: 150.50
}
```

#### UseReferralCodeDto

```typescript
{
  newUserTelegramId: '987654321',
  referralCode: '87654321'
}
```

#### RecordPaymentDto

```typescript
{
  telegramId: '987654321';
}
```

#### AddBonusDto

```typescript
{
  telegramId: '987654321',
  amount: 100.50
}
```

### 3. **Добавлена документация для каждого эндпоинта**

#### GET /referrals/:telegramId

- **Summary:** Получить статистику рефералов пользователя
- **Description:** Возвращает информацию о реферальных кодах, количестве приглашенных, платежах и начисленных бонусах
- **Example Response:** 200 OK с полным объектом ReferralResponseDto

#### POST /referrals/use-code

- **Summary:** Применить реферальный код для пользователя
- **Description:** Связывает нового пользователя с референом через его код. Увеличивает счетчик приглашенных у владельца кода.
- **Example Request & Response:** Полные примеры в Swagger

#### POST /referrals/payment

- **Summary:** Зафиксировать платеж пользователя
- **Description:** Увеличивает счетчик платежей у рефере пользователя на 1. Вызывается после того как пользователь сделал платеж.

#### POST /referrals/bonus

- **Summary:** Начислить бонусы рефереру пользователя
- **Description:** Добавляет бонусы рефереру пользователя. Бонусы начисляются владельцу кода, который использовал данный пользователь при регистрации.

#### GET /referrals/:telegramId/my-referrals

- **Summary:** Получить список приглашенных пользователей
- **Description:** Возвращает список всех пользователей, которые зарегистрировались по реферальному коду данного пользователя.
- **Example Response:** Массив с примерами 2+ приглашенных

## 📁 Созданные файлы

```
src/referrals/dto/
├── referral-response.dto.ts       (обновлен - добавлены описания)
├── use-referral-code.dto.ts       (новый)
├── record-payment.dto.ts          (новый)
└── add-bonus.dto.ts               (новый)

src/referrals/
└── referrals.controller.ts        (обновлен - добавлены Swagger декораторы)
```

## 🎯 Как выглядит в Swagger UI

### GET /referrals/:telegramId

```
Swagger покажет:
- Параметр: telegramId (string, example: 111111111)
- Response 200: ReferralResponseDto с примером
- Response 404: User not found
```

### POST /referrals/use-code

```
Swagger покажет:
- Request Body: UseReferralCodeDto
  Example:
  {
    "newUserTelegramId": "987654321",
    "referralCode": "87654321"
  }
- Response 200: { "message": "Referral code applied successfully" }
```

### POST /referrals/payment

```
Swagger покажет:
- Request Body: RecordPaymentDto
  Example:
  {
    "telegramId": "987654321"
  }
- Response 200: { "message": "Payment recorded successfully" }
```

### POST /referrals/bonus

```
Swagger покажет:
- Request Body: AddBonusDto
  Example:
  {
    "telegramId": "987654321",
    "amount": 100.5
  }
- Response 200: { "message": "Bonus added successfully" }
```

### GET /referrals/:telegramId/my-referrals

```
Swagger покажет:
- Параметр: telegramId (string, example: 111111111)
- Response 200: Array of referrals
  Example:
  [
    {
      "telegramId": "987654321",
      "referralCode": "99999999",
      "usedReferralCode": "87654321",
      "referralsCount": 0,
      "paymentsCount": 1,
      "bonusAccrued": 25.5
    },
    ...
  ]
```

## 📝 ApiProperty параметры

Каждое поле DTO теперь имеет:

- **example** - конкретное значение для примера
- **description** - понятное описание что это поле означает
- **type** - тип данных (автоматически определяется)

## ✨ Example Values в Swagger

Все POST запросы теперь показывают "Example Value" в Swagger:

```
POST /referrals/use-code

Request body:
{
  "newUserTelegramId": "987654321",
  "referralCode": "87654321"
}

Response:
{
  "message": "Referral code applied successfully"
}
```

## 🔍 Проверка в Swagger UI

После запуска приложения откройте:

```
http://localhost:3000/api
```

Там вы найдете раздел "referrals" со всеми эндпоинтами, документацией и примерами.

## ✅ Проверка

```bash
# Проект собирается без ошибок
npm run build
# ✓ Успешно

# Запустить приложение
npm run start:dev
# Swagger будет доступен на http://localhost:3000/api
```

---

**Дата обновления:** 25 февраля 2026
**Статус:** ✅ Полная Swagger документация готова
