/*
  Warnings:

  - The values [CONTACTED] on the enum `LeadStatus` will be removed. If these variants are still used in the database, this will fail.
  - The `source` column on the `Lead` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `name` to the `Admin` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `budget` on the `Lead` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "public"."BudgetRange" AS ENUM ('UNDER_25K', 'FROM_25K_TO_50K', 'FROM_50K_TO_100K', 'ABOVE_100K');

-- CreateEnum
CREATE TYPE "public"."LeadSource" AS ENUM ('WEBSITE', 'REFERRAL', 'INSTAGRAM', 'LINKEDIN');

-- AlterEnum
BEGIN;
CREATE TYPE "public"."LeadStatus_new" AS ENUM ('NEW', 'IN_PROGRESS', 'QUALIFIED', 'CLOSED');
ALTER TABLE "public"."Lead" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "public"."Lead" ALTER COLUMN "status" TYPE "public"."LeadStatus_new" USING ("status"::text::"public"."LeadStatus_new");
ALTER TYPE "public"."LeadStatus" RENAME TO "LeadStatus_old";
ALTER TYPE "public"."LeadStatus_new" RENAME TO "LeadStatus";
DROP TYPE "public"."LeadStatus_old";
ALTER TABLE "public"."Lead" ALTER COLUMN "status" SET DEFAULT 'NEW';
COMMIT;

-- AlterTable
ALTER TABLE "public"."Admin" ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."Lead" DROP COLUMN "budget",
ADD COLUMN     "budget" "public"."BudgetRange" NOT NULL,
DROP COLUMN "source",
ADD COLUMN     "source" "public"."LeadSource" NOT NULL DEFAULT 'WEBSITE';
