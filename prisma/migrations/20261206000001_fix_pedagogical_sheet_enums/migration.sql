-- Align PedagogicalSheet.gradeLevel and status columns with Prisma enum types
ALTER TABLE "PedagogicalSheet"
  ALTER COLUMN "gradeLevel" TYPE "EducationalLevel" USING "gradeLevel"::"EducationalLevel";

ALTER TABLE "PedagogicalSheet"
  ALTER COLUMN "status" DROP DEFAULT,
  ALTER COLUMN "status" TYPE "LessonStatus" USING "status"::"LessonStatus",
  ALTER COLUMN "status" SET DEFAULT 'DRAFT'::"LessonStatus";
