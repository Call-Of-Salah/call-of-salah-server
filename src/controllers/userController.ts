import type { Request, Response } from 'express';

import { UnauthorizedError } from '../common/errors.js';
import { sendSuccess } from '../common/responses.js';
import type { UserService } from '../common/services/index.js';
import type { CheckUsernameQuery } from '../routes/users.schema.js';

export function createUserController(userService: UserService) {
  return {
    checkUsername: async (_req: Request, res: Response): Promise<void> => {
      const query = res.locals['validatedQuery'] as CheckUsernameQuery;
      sendSuccess(res, { available: await userService.isUsernameAvailable(query.username) });
    },

    getMe: async (req: Request, res: Response): Promise<void> => {
      const user = req.user;
      if (!user) {
        throw new UnauthorizedError('NO_TOKEN', 'Missing or invalid Authorization header');
      }

      sendSuccess(res, {
        id: user.id,
        authUid: user.authUid,
        status: user.status,
        role: user.role,
        masjidId: user.masjidId,
      });
    },
  };
}
