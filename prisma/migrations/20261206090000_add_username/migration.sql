-- Usernames are optional until registration flows populate them. Compare without case.
ALTER TABLE "users" ADD COLUMN "username" VARCHAR(20);

CREATE UNIQUE INDEX "users_username_lower_key"
ON "users" (LOWER("username"))
WHERE "username" IS NOT NULL;
