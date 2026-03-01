/*
  Warnings:

  - You are about to drop the column `gainedWeight` on the `Progress` table. All the data in the column will be lost.
  - You are about to drop the column `targetWeight` on the `Progress` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Progress" DROP COLUMN "gainedWeight",
DROP COLUMN "targetWeight",
ADD COLUMN     "gainedCalories" DOUBLE PRECISION,
ADD COLUMN     "targetCalories" DOUBLE PRECISION;
