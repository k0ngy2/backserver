"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function checkUsers() {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                telegramId: true,
            },
        });
        const referralStats = await prisma.referralStats.findMany({
            select: {
                telegramId: true,
                referralCode: true,
                usedReferralCode: true,
                referralsCount: true,
                paymentsCount: true,
                bonusAccrued: true,
            },
        });
        console.log('=== Существующие пользователи ===');
        console.table(users);
        console.log(`\nВсего пользователей: ${users.length}`);
        console.log('\n=== Статистика рефералов ===');
        console.table(referralStats);
        const withoutCode = referralStats.filter((r) => !r.referralCode);
        if (withoutCode.length > 0) {
            console.log(`\n⚠️ Записей без реферальных кодов: ${withoutCode.length}`);
        }
        else {
            console.log('\n✅ Все пользователи имеют реферальные коды');
        }
    }
    catch (error) {
        console.error('Ошибка при запросе:', error);
    }
    finally {
        await prisma.$disconnect();
    }
}
checkUsers();
//# sourceMappingURL=check-users.js.map