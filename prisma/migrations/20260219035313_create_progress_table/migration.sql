-- CreateTable
CREATE TABLE "Progress" (
    "id" SERIAL NOT NULL,
    "telegramId" TEXT NOT NULL,
    "targetWeight" DOUBLE PRECISION,
    "gainedWeight" DOUBLE PRECISION,

    CONSTRAINT "Progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Progress_telegramId_key" ON "Progress"("telegramId");

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_telegramId_fkey" FOREIGN KEY ("telegramId") REFERENCES "User"("telegramId") ON DELETE CASCADE ON UPDATE CASCADE;
