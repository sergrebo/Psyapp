import { Router } from 'express';
import { createRole, getAllRoles, updateRole, deleteRole } from '../controllers/roleController.js';
import { validateSchema } from '../schemas/validator.js';
import { roleSchema } from '../schemas/roleSquema.js';

const router = Router();

router.post('/', validateSchema(roleSchema), createRole);
router.get('/', getAllRoles);

export default router;