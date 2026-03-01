import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    // Создание нового пользователя
    const user = await prisma.user.create({
      data: {
        telegramId: `user_${Date.now()}`, // Уникальный telegramId на основе текущего времени
        age: 25,
        height: 180,
        weight: 75,
        gender: 'male',
        goal: 'lose_weight',
      },
    });

    console.log('✅ Пользователь успешно создан:', user);
  } catch (error) {
    console.error('❌ Ошибка при создании пользователя:', error);
  } finally {
    // Закрытие соединения с базой данных
    await prisma.$disconnect();
  }
}

main();
