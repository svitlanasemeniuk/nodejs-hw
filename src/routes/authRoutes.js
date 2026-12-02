import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  loginUser,
  logoutUser,
  refreshUserSession,
  registerUser,
  requestResetEmail,
  resetPassword,
} from '../controllers/authController.js';
import {
  loginUserSchema,
  registerUserSchema,
  requestResetEmailSchema,
  resetPasswordSchema,
} from '../validations/authValidation.js';

const routes = Router();

// Повертаємо /auth на місце для кожного маршруту!
routes.post('/auth/register', celebrate(registerUserSchema), registerUser);
routes.post('/auth/login', celebrate(loginUserSchema), loginUser);
routes.post('/auth/logout', logoutUser);
routes.post('/auth/refresh', refreshUserSession);

routes.post(
  '/auth/request-reset-email',
  celebrate(requestResetEmailSchema),
  requestResetEmail,
);

routes.post(
  '/auth/reset-password',
  celebrate(resetPasswordSchema),
  resetPassword,
);

export default routes;
