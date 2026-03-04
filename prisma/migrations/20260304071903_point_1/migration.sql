-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "showBranch" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "showCollege" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "showYear" BOOLEAN NOT NULL DEFAULT false;
