import { z } from 'zod';

/** Shared username policy for availability checks and future registration routes. */
export const usernameSchema = z
  .string()
  .trim()
  .min(3)
  .max(20)
  .regex(/^[a-zA-Z0-9_]+$/);

export function normalizeUsername(username: string): string {
  return username.trim();
}
