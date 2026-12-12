import { z } from 'zod';
import { usernameSchema } from '../common/validation/username.js';

export const checkUsernameQuerySchema = z.object({ username: usernameSchema });
export type CheckUsernameQuery = z.infer<typeof checkUsernameQuerySchema>;
export const checkUsernameResponseSchema = z.object({ available: z.boolean() });

export const meResponseSchema = z.object({
  id: z.string(),
  authUid: z.string(),
  status: z.string(),
  role: z.string(),
  masjidId: z.string(),
});

export type MeResponse = z.infer<typeof meResponseSchema>;
