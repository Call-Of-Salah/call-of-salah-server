import { Router } from 'express';
import type { RequestHandler } from 'express';
import { UnprocessableEntityError } from '../common/errors.js';
import type { JwtVerifier } from '../common/auth/jwtVerifier.js';
import { createRequireAuth, createRequireJwt } from '../common/middlewares/requireAuth.js';
import { validateResponse } from '../common/middlewares/validate.js';
import { createUserController } from '../controllers/userController.js';
import { checkUsernameQuerySchema, checkUsernameResponseSchema, meResponseSchema } from './users.schema.js';
import type { UserRepository } from '../common/repositories/interfaces/index.js';
import type { UserService } from '../common/services/index.js';

export interface UserRoutesDeps {
  jwtVerifier: JwtVerifier;
  userRepository: UserRepository;
  userService: UserService;
}

export function createUserRouter(deps: UserRoutesDeps): Router {
  const router = Router();
  const controller = createUserController(deps.userService);
  const requireJwt = createRequireJwt({ jwtVerifier: deps.jwtVerifier });
  const requireAuth = createRequireAuth({ jwtVerifier: deps.jwtVerifier, userRepository: deps.userRepository });

  router.get(
    '/check-username',
    requireJwt,
    validateUsernameQuery,
    validateResponse(checkUsernameResponseSchema),
    controller.checkUsername,
  );

  router.get('/me', requireAuth, validateResponse(meResponseSchema), controller.getMe);

  return router;
}

const validateUsernameQuery: RequestHandler = (req, res, next) => {
  const parsed = checkUsernameQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    next(
      new UnprocessableEntityError(
        'INVALID_USERNAME',
        'Username must be 3-20 characters and contain only letters, numbers, or underscores',
        parsed.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
      ),
    );
    return;
  }
  res.locals['validatedQuery'] = parsed.data;
  next();
};
