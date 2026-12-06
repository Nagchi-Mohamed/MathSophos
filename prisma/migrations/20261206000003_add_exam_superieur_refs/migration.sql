-- Add optional Supérieur scoping columns on Exam for streams, modules and lessons
ALTER TABLE "Exam" ADD COLUMN IF NOT EXISTS "educationalStreamId" TEXT;
ALTER TABLE "Exam" ADD COLUMN IF NOT EXISTS "moduleId" TEXT;
ALTER TABLE "Exam" ADD COLUMN IF NOT EXISTS "lessonId" TEXT;

CREATE INDEX IF NOT EXISTS "Exam_educationalStreamId_idx" ON "Exam"("educationalStreamId");
CREATE INDEX IF NOT EXISTS "Exam_moduleId_idx" ON "Exam"("moduleId");
CREATE INDEX IF NOT EXISTS "Exam_lessonId_idx" ON "Exam"("lessonId");
