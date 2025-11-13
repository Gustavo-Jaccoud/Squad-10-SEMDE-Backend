/*
  Warnings:

  - Added the required column `type` to the `financial` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."FinancialType" AS ENUM ('ENTRADA', 'SAIDA');

-- AlterTable
ALTER TABLE "public"."financial" ADD COLUMN     "type" "public"."FinancialType" NOT NULL;
