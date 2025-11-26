/*
  Warnings:

  - Added the required column `categoryId` to the `action` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."action" ADD COLUMN     "categoryId" UUID NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."action" ADD CONSTRAINT "action_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
