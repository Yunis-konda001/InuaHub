-- Scholarship pathways mentors can guide Kakuma students on (e.g. WUSC, DAFI).
ALTER TABLE "mentors" ADD COLUMN IF NOT EXISTS "pathways" JSONB NOT NULL DEFAULT '[]';
