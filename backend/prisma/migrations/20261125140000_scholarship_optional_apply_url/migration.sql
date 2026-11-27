-- Application / website link is optional (some scholarships have no fixed public URL).
ALTER TABLE "scholarships" ALTER COLUMN "apply_url" DROP NOT NULL;
