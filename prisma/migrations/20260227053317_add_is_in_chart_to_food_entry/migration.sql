-- AlterTable
ALTER TABLE "FoodEntry" ADD COLUMN     "isInChart" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "FoodEntry_isInChart_idx" ON "FoodEntry"("isInChart");
