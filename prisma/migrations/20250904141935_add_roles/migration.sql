-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('ADMIN', 'ADVISOR', 'PARLIAMENTARY');

-- AlterTable
ALTER TABLE "public"."users" ADD COLUMN     "role" "public"."Role" NOT NULL DEFAULT 'ADVISOR';
