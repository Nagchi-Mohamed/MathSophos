-- Add AI periodic content audit schedule config and audit run history
CREATE TABLE IF NOT EXISTS "AiAuditConfig" (
  "id" TEXT NOT NULL DEFAULT 'singleton',
  "enabled" BOOLEAN NOT NULL DEFAULT true,
  "intervalDays" INTEGER NOT NULL DEFAULT 7,
  "maxAiRebuildsPerRun" INTEGER NOT NULL DEFAULT 8,
  "lastRunAt" TIMESTAMP(3),
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AiAuditConfig_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "AiAuditRun" (
  "id" TEXT NOT NULL,
  "trigger" TEXT NOT NULL DEFAULT 'MANUAL',
  "intervalDays" INTEGER NOT NULL DEFAULT 7,
  "status" TEXT NOT NULL DEFAULT 'RUNNING',
  "scannedCount" INTEGER NOT NULL DEFAULT 0,
  "repairedLatexCount" INTEGER NOT NULL DEFAULT 0,
  "regeneratedCount" INTEGER NOT NULL DEFAULT 0,
  "report" JSONB,
  "errorMessage" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "completedAt" TIMESTAMP(3),
  CONSTRAINT "AiAuditRun_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "AiAuditRun_createdAt_idx" ON "AiAuditRun"("createdAt");

INSERT INTO "AiAuditConfig" ("id", "enabled", "intervalDays", "maxAiRebuildsPerRun", "updatedAt")
VALUES ('singleton', true, 7, 8, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
