"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    try {
        const user = await prisma.user.create({
            data: {
                telegramId: `user_${Date.now()}`,
                age: 25,
                height: 180,
                weight: 75,
                gender: 'male',
                goal: 'lose_weight',
            },
        });
        console.log('✅ Пользователь успешно создан:', user);
    }
    catch (error) {
        console.error('❌ Ошибка при создании пользователя:', error);
    }
    finally {
        await prisma.$disconnect();
    }
}
main();
//# sourceMappingURL=prisma-test.js.map