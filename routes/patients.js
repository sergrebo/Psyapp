import { Router } from 'express';
import { createPatient, getAllPatients, updatePatient, deletePatient } from '../controllers/patientController.js';
import { validateSchema } from '../schemas/validator.js';
import { patientSchema } from '../schemas/patientSquema.js';

const router = Router();

router.post('/', validateSchema(patientSchema), createPatient);
router.get('/', getAllPatients);

export default router;