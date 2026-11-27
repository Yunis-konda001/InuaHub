-- Optional KCSE mean grade on scholarships (alongside min_points).
ALTER TABLE "scholarships" ADD COLUMN IF NOT EXISTS "min_grade" TEXT;
