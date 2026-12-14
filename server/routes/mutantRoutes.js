import express from 'express';
import {
  getAllMutants,
  getMutantsById,
  createNewMutant,
  updateMutant,
  deleteMutant,
} from '../controllers/mutantControllers.js';

const router = express.Router();

router.get('/', getAllMutants);
router.get('/:id', getMutantsById);
router.post('/', createNewMutant);
router.put('/:id', updateMutant);
router.delete('/:id', deleteMutant);

export default router;
