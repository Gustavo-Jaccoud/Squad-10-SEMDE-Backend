/*
  Warnings:

  - You are about to drop the column `addressId` on the `task` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."task" DROP CONSTRAINT "task_addressId_fkey";

-- AlterTable
ALTER TABLE "public"."task" DROP COLUMN "addressId";
