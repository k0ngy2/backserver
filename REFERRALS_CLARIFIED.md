# 🎯 Уточненная система рефераллов - ГОТОВА

## ✨ Основные улучшения

### ✅ Что работает правильно

1. **8-значный реф код из цифр**
   - Генерируется автоматически при создании пользователя
   - Уникальный (до 10 попыток переотрочки при коллизии)

2. **usedReferralCode может быть невалидным**
   - Если передан неверный код - он все равно сохраняется
   - Никаких ошибок не выбрасывается
   - Регистрация продолжается нормально

3. **Автоматический подсчет статистики**
   - `referralsCount` - увеличивается при валидном коде
   - `paymentsCount` - увеличивается при платеже
   - `bonusAccrued` - увеличивается при начислении бонуса

4. **Структура базы данных оптимизирована**
   - `referralCode` и `usedReferralCode` теперь в `ReferralStats`
   - User таблица чище (содержит только профиль)
   - Меньше JOIN'ов при запросах

## 🔧 Основная логика

```typescript
// При создании пользователя
async create(createUserDto) {
  // 1. Генерируем уникальный код
  const referralCode = await generateReferralCodeUnique();

  // 2. Создаем User
  const user = await prisma.user.create(...);

  // 3. Создаем ReferralStats с кодом и usedReferralCode
  await createReferralStatsForUser(
    telegramId,
    referralCode,
    createUserDto.referralCode  // Может быть любым!
  );

  // 4. Если код валидный - увеличиваем счетчик у реферера
  // Если нет - просто логируем ошибку
  await useReferralCode(telegramId, referralCode);
}
```

## 📝 Api остается неизменным

### Создание пользователя с кодом

```bash
POST /users
{
  "telegramId": "123456789",
  "referralCode": "87654321"  // Может быть любым кодом
}
```

### Получение статистики

```bash
GET /referrals/123456789
# Ответ: {referralCode, usedReferralCode, referralsCount, paymentsCount, bonusAccrued}
```

### Фиксирование платежа

```bash
POST /referrals/payment
{ "telegramId": "123456789" }
```

### Начисление бонуса

```bash
POST /referrals/bonus
{ "telegramId": "123456789", "amount": 100 }
```

## 🗄️ Новая структура базы

### ReferralStats

```sql
id                 INT PRIMARY KEY
telegramId         VARCHAR UNIQUE (FK -> User)
referralCode       VARCHAR UNIQUE         -- 8 цифр
usedReferralCode   VARCHAR NULL           -- Любой код (может быть невалидным)
referralsCount     INT DEFAULT 0
paymentsCount      INT DEFAULT 0
bonusAccrued       DECIMAL DEFAULT 0
createdAt          TIMESTAMP DEFAULT now()
updatedAt          TIMESTAMP
```

### User

```sql
id                 INT PRIMARY KEY
telegramId         VARCHAR UNIQUE
age                INT NULL
height             FLOAT NULL
weight             FLOAT NULL
gender             VARCHAR NULL
goal               VARCHAR NULL
activity           VARCHAR NULL
timeZone           VARCHAR NULL
-- ❌ referralCode УДАЛЕН (теперь в ReferralStats)
-- ❌ usedReferralCode УДАЛЕН (теперь в ReferralStats)
```

## 🚀 Доступные эндпоинты

| Метод  | Путь                                  | Описание              |
| ------ | ------------------------------------- | --------------------- |
| `GET`  | `/referrals/:telegramId`              | Получить статистику   |
| `POST` | `/referrals/use-code`                 | Применить код вручную |
| `POST` | `/referrals/payment`                  | Зафиксировать платеж  |
| `POST` | `/referrals/bonus`                    | Начислить бонус       |
| `GET`  | `/referrals/:telegramId/my-referrals` | Список рефереров      |

## 💡 Примеры жизненного цикла

### Случай 1: Валидный код приглашателя

```
User A создается с кодом "12345678"
↓
User B создается с кодом "12345678" A
↓
Проверяем: код "12345678" существует? ✅ ДА
↓
B.usedReferralCode = "12345678"
A.referralsCount += 1 ✓
```

### Случай 2: Невалидный код

```
User A создается с кодом "INVALID"
↓
Проверяем: код "INVALID" существует? ❌ НЕТ
↓
A.usedReferralCode = "INVALID"  ← Просто сохраняется!
A.referralsCount += 0  ← Счетчик не меняется
↓
Никаких ошибок! ✓ Регистрация успешна
```

### Случай 3: Платеж от рефера

```
User B (у которого usedReferralCode = "12345678") делает платеж
↓
POST /referrals/payment { telegramId: B }
↓
Ищем: кто владеет кодом "12345678"? → User A
↓
A.paymentsCount += 1 ✓
```

## 🔐 Безопасность

- ✅ Код уникален (UNIQUE constraint)
- ✅ Невалидные коды не ломают логику
- ✅ All операции завёрнуты в try-catch
- ✅ Нет утечки ошибок в API

## 📊 Миграция

Миграция `20260225_move_referral_to_stats` уже применена:

- ✅ Перенес existующие коды из User в ReferralStats
- ✅ Удалил колонки из User
- ✅ Создал индексы

## ✅ Проверка

```bash
# Проверить что компилируется
npm run build

# Проверить пользователей и коды
npx ts-node check-users.ts
```

---

**Готово к использованию!** 🎉

Все логика уточнена согласно требованиям:

- ✅ 8-значные коды из цифр
- ✅ Автоматическое переоторочение при коллизии
- ✅ Поддержка невалидных кодов без ошибок
- ✅ Перенос в ReferralStats для чистоты структуры
