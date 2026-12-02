import { Router } from 'express';
import { getCurrentUser, postRegisterUser, postUserLogin } from '../controllers/auth.js';

const authRouter = Router();

authRouter.get('/me', getCurrentUser);
authRouter.post('/register', postRegisterUser);
authRouter.post('/login', postUserLogin);


export { authRouter };