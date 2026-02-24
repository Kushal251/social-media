/*
  Warnings:

  - You are about to drop the column `type` on the `CommentReaction` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "CommentReaction" DROP COLUMN "type",
ADD COLUMN     "like" BOOLEAN NOT NULL DEFAULT false;
