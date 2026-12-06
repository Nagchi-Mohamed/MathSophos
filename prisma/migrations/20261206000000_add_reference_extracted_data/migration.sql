-- Add extractedData JSONB column to PedagogicalReference if missing
ALTER TABLE "PedagogicalReference" ADD COLUMN IF NOT EXISTS "extractedData" JSONB;
