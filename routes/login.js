import { Router } from 'express';
import { loginUser } from '../controllers/userController.js';
import { validateSchema } from '../schemas/validator.js';
import { loginSchema } from '../schemas/loginSquema.js';

const router = Router();

router.post('/', validateSchema(loginSchema), loginUser);

export default router;