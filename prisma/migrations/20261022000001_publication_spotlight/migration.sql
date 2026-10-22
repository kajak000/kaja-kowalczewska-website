-- AlterTable
ALTER TABLE "Publication" ADD COLUMN     "coverAlt" TEXT,
ADD COLUMN     "coverPath" TEXT,
ADD COLUMN     "spotlight" BOOLEAN NOT NULL DEFAULT false;
