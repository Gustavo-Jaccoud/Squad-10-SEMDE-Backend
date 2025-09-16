-- CreateTable
CREATE TABLE "public"."State" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "uf" CHAR(2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "State_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "State_uf_key" ON "public"."State"("uf");
