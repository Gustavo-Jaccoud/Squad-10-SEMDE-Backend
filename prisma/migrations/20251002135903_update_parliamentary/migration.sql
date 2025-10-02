/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `parliamentary` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "parliamentary_userId_key" ON "public"."parliamentary"("userId");
