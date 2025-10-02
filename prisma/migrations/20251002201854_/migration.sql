/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `advisor` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "advisor_userId_key" ON "public"."advisor"("userId");
