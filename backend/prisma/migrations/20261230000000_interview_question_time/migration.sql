ALTER TABLE "InterviewQuestion" ADD COLUMN IF NOT EXISTS "timeAllottedSeconds" INTEGER NOT NULL DEFAULT 600;

-- Fails on purpose if old Interview rows exist: each needs a real recruiter.
ALTER TABLE "Interview" ADD COLUMN IF NOT EXISTS "recruiterId" TEXT NOT NULL;
CREATE INDEX IF NOT EXISTS "Interview_recruiterId_idx" ON "Interview"("recruiterId");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Interview_recruiterId_fkey') THEN
    ALTER TABLE "Interview" ADD CONSTRAINT "Interview_recruiterId_fkey"
      FOREIGN KEY ("recruiterId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

ALTER TYPE "SessionStatus" ADD VALUE IF NOT EXISTS 'EXPIRED';
