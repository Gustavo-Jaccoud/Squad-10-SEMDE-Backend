/*
  Warnings:

  - You are about to drop the column `note` on the `contact` table. All the data in the column will be lost.
  - You are about to drop the column `subject` on the `contact` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."contact" DROP COLUMN "note",
DROP COLUMN "subject";
