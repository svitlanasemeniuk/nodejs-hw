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
routes.post('/register', celebrate(registerUserSchema), registerUser);
routes.post('/login', celebrate(loginUserSchema), loginUser);
routes.post('/logout', logoutUser);
routes.post('/refresh', refreshUserSession);

routes.post(
  '/request-reset-email',
  celebrate(requestResetEmailSchema),
  requestResetEmail,
);

routes.post('/reset-password', celebrate(resetPasswordSchema), resetPassword);

export default routes;
