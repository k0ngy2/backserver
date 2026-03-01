# 📋 Уточнение системы рефераллов - ЗАВЕРШЕНО

## ✅ Что было изменено

### 1. **Переstructurизация базы данных** 🗄️

Перенесли `referralCode` и `usedReferralCode` из таблицы `User` в таблицу `ReferralStats`

**До:**

```
User            ReferralStats
├── referralCode ├── telegramId
├── usedReferralCode └── (stats)
```

**После:**

```
User            ReferralStats
├── (основные    ├── telegramId
│   поля)        ├── referralCode ✨
│                ├── usedReferralCode ✨
│                └── (stats)
```

### 2. **Миграция базы данных** 📝

- ✅ Создана миграция `20260225_move_referral_to_stats`
- ✅ Автоматически мигрированы существующие коды из User в ReferralStats
- ✅ Удалены поля из User таблицы после миграции

### 3. **Обновлен ReferralsService** 🔧

**Новые методы:**

- `generateReferralCodeUnique()` - Генерирует уникальный код (до 10 попыток перегенерирования)
- `createReferralStatsForUser(telegramId, referralCode, usedReferralCode?)` - Создает статистику с кодом

**Обновлены методы:**

- `getReferralStats()` - Теперь читает из ReferralStats вместо User
- `useReferralCode()` - **Не выбрасывает ошибку если код невалидный**, просто сохраняет его
- `incrementPaymentCount()` - Читает usedReferralCode из ReferralStats
- `addBonus()` - Читает usedReferralCode из ReferralStats
- `getReferrals()` - Читает referralCode из ReferralStats

**Обработка ошибок:**

- ✅ Все методы try-catch обёрнуты
- ✅ Нет выброса ошибок при невалидном коде
- ✅ Если невалидный код - просто сохраняется в usedReferralCode

### 4. **Обновлен UsersService** 👥

**Новый процесс создания пользователя:**

```
1. Генерируем уникальный referralCode
2. Создаем User без referralCode и usedReferralCode
3. Создаем ReferralStats с кодом и usedReferralCode (если передан)
4. Если передан код приглашателя:
   - Пытаемся увеличить referralsCount у владельца кода
   - Если код невалидный - ошибка не срывает регистрацию
5. Создаем Progress если все требуемые поля заполнены
```

### 5. **Обновлен check-users.ts** 🔍

Скрипт теперь запрашивает User и ReferralStats отдельно для проверки

## 🏗️ Структура данных

### ReferralStats (после миграции)

```typescript
{
  id: number,
  telegramId: string (FK -> User),
  referralCode: string (UNIQUE),     // 8-значный код пользователя
  usedReferralCode: string | null,   // Код приглашателя (может быть любой)
  referralsCount: number,            // Сколько человек пришло по коду
  paymentsCount: number,             // Сколько платежей от них
  bonusAccrued: number,              // Сколько бонусов начислено
  createdAt: datetime,
  updatedAt: datetime
}
```

### User (после миграции)

```typescript
{
  id: number,
  telegramId: string (UNIQUE),
  age?: number,
  height?: number,
  weight?: number,
  gender?: string,
  goal?: string,
  activity?: string,
  timeZone?: string,
  // ❌ referralCode и usedReferralCode УДАЛЕНЫ
  progress?: Progress,
  foodEntries: FoodEntry[],
  referralStats: ReferralStats
}
```

## 📊 Жизненный цикл (обновленный)

### Шаг 1: Регистрация пользователя A

```bash
POST /users
{
  "telegramId": "111111111"
}
```

**Что происходит:**

- User.telegramId = "111111111" ✅
- ReferralStats.referralCode = "87654321" (генерируется) ✅
- ReferralStats.usedReferralCode = null ✅
- ReferralStats.referralsCount = 0 ✅

### Шаг 2: Регистрация пользователя B с невалидным кодом

```bash
POST /users
{
  "telegramId": "222222222",
  "referralCode": "INVALID_CODE"
}
```

**Что происходит:**

- User.telegramId = "222222222" ✅
- ReferralStats.referralCode = "12345678" (генерируется) ✅
- ReferralStats.usedReferralCode = "INVALID_CODE" ✅ (сохраняется!)
- Нет ошибки! ✅
- Статистика A не изменилась (код невалидный)

### Шаг 3: Регистрация пользователя C с кодом A

```bash
POST /users
{
  "telegramId": "333333333",
  "referralCode": "87654321"
}
```

**Что происходит:**

- User.telegramId = "333333333" ✅
- ReferralStats.referralCode = "99999999" (генерируется) ✅
- ReferralStats.usedReferralCode = "87654321" ✅
- ReferralStats A.referralsCount = 1 ✅ (увеличена!)

### Шаг 4: C делает платеж

```bash
POST /referrals/payment
{
  "telegramId": "333333333"
}
```

**Что происходит:**

- ReferralStats A.paymentsCount = 1 ✅

### Шаг 5: Начисление бонуса C

```bash
POST /referrals/bonus
{
  "telegramId": "333333333",
  "amount": 100
}
```

**Что происходит:**

- ReferralStats A.bonusAccrued = 100 ✅

### Шаг 6: Проверка статистики A

```bash
GET /referrals/111111111
```

**Ответ:**

```json
{
  "telegramId": "111111111",
  "referralCode": "87654321",
  "usedReferralCode": null,
  "referralsCount": 1,
  "paymentsCount": 1,
  "bonusAccrued": 100
}
```

## 🔄 Обработка ошибок

### Невалидный код при регистрации

- ❌ **Было:** выброс ошибки, срыв регистрации
- ✅ **Теперь:** код сохраняется в usedReferralCode, регистрация продолжается

### Генерирование кода при каллизии

- Перегенерирование до 10 раз
- Если не удалось - выброс ошибки при создании пользователя

## ✨ Преимущества нового подхода

1. **Лучше организованы данные** - Рефератная информация в одной таблице
2. **Меньше запросов** - Не нужно JOIN User.referralCode с ReferralStats
3. **Гибче** - usedReferralCode может быть любым, даже невалидным
4. **Надежнее** - Ошибки не срывают регистрацию
5. **Чище** - User таблица содержит только профильную информацию

## 🚀 Использование остается неизменным

```bash
# Создание пользователя с кодом приглашателя
POST /users
{
  "telegramId": "123456789",
  "age": 30,
  "height": 180,
  "weight": 75,
  "gender": "М",
  "goal": "Похудение",
  "activity": "Средняя активность",
  "referralCode": "87654321"
}

# Получение статистики
GET /referrals/123456789

# Фиксирование платежа
POST /referrals/payment
{ "telegramId": "123456789" }

# Начисление бонуса
POST /referrals/bonus
{ "telegramId": "123456789", "amount": 100 }
```

## ✅ Проверка

```bash
# Сборка проекта
npm run build
# ✓ Успешно, без ошибок

# Проверить пользователей и коды
npx ts-node check-users.ts
```

---

**Дата обновления:** 25 февраля 2026
**Статус:** ✅ Полностью готово
**Тестирование:** Проект успешно компилируется
