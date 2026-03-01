-- CreateTable
CREATE TABLE "FoodEntry" (
    "id" SERIAL NOT NULL,
    "telegramId" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mealName" TEXT NOT NULL,
    "calories" DOUBLE PRECISION NOT NULL,
    "protein" DOUBLE PRECISION NOT NULL,
    "fat" DOUBLE PRECISION NOT NULL,
    "carbs" DOUBLE PRECISION NOT NULL,
    "mealType" TEXT NOT NULL,
    "isInDiary" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "FoodEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "FoodEntry_telegramId_idx" ON "FoodEntry"("telegramId");

-- CreateIndex
CREATE INDEX "FoodEntry_timestamp_idx" ON "FoodEntry"("timestamp");

-- CreateIndex
CREATE INDEX "FoodEntry_isInDiary_idx" ON "FoodEntry"("isInDiary");

-- AddForeignKey
ALTER TABLE "FoodEntry" ADD CONSTRAINT "FoodEntry_telegramId_fkey" FOREIGN KEY ("telegramId") REFERENCES "User"("telegramId") ON DELETE CASCADE ON UPDATE CASCADE;
