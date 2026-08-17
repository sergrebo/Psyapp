import { Router } from 'express';
import { createUser, getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';
import { validateSchema } from '../schemas/validator.js';
import { userSchema } from '../schemas/userSquema.js';

const router = Router();

router.post('/', validateSchema(userSchema),createUser);
router.get('/', getAllUsers);
router.get('/:id', getUserById);

export default router;