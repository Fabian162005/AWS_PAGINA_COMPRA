import express from 'express';
import { getProfileByUserId, createProfile, updateProfile } from '../controllers/profileController.js';

const router = express.Router();

router.get('/:userId', getProfileByUserId);
router.post('/:userId', createProfile);
router.put('/:userId', updateProfile);

export default router;