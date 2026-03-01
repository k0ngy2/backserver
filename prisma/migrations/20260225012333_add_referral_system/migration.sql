/*
  Warnings:

  - A unique constraint covering the columns `[referralCode]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "FoodEntry" ALTER COLUMN "nutrition" DROP DEFAULT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "referralCode" TEXT,
ADD COLUMN     "usedReferralCode" TEXT;

-- Generate referral codes for existing users
WITH numbered_users AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY id) as rn
  FROM "User"
  WHERE "referralCode" IS NULL
)
UPDATE "User" u
SET "referralCode" = LPAD(((nu.rn + floor(random() * 10000000)::int)::bigint % 100000000)::text, 8, '0')
FROM numbered_users nu
WHERE u.id = nu.id;

-- CreateTable
CREATE TABLE "ReferralStats" (
    "id" SERIAL NOT NULL,
    "telegramId" TEXT NOT NULL,
    "referralsCount" INTEGER NOT NULL DEFAULT 0,
    "paymentsCount" INTEGER NOT NULL DEFAULT 0,
    "bonusAccrued" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReferralStats_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ReferralStats_telegramId_key" ON "ReferralStats"("telegramId");

-- CreateIndex
CREATE UNIQUE INDEX "User_referralCode_key" ON "User"("referralCode");

-- AddForeignKey
ALTER TABLE "ReferralStats" ADD CONSTRAINT "ReferralStats_telegramId_fkey" FOREIGN KEY ("telegramId") REFERENCES "User"("telegramId") ON DELETE CASCADE ON UPDATE CASCADE;
