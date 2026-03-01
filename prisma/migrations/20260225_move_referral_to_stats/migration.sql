-- AddColumn to ReferralStats
ALTER TABLE "ReferralStats" ADD COLUMN "referralCode" TEXT,
ADD COLUMN "usedReferralCode" TEXT;

-- Migrate data from User to ReferralStats
UPDATE "ReferralStats" rs
SET "referralCode" = u."referralCode",
    "usedReferralCode" = u."usedReferralCode"
FROM "User" u
WHERE rs."telegramId" = u."telegramId";

-- Make referralCode NOT NULL in ReferralStats
ALTER TABLE "ReferralStats" ALTER COLUMN "referralCode" SET NOT NULL;

-- Add unique constraint on referralCode
CREATE UNIQUE INDEX "ReferralStats_referralCode_key" ON "ReferralStats"("referralCode");

-- DropIndex on User
DROP INDEX IF EXISTS "User_referralCode_key";

-- DropColumn from User
ALTER TABLE "User" DROP COLUMN "referralCode",
DROP COLUMN "usedReferralCode";
