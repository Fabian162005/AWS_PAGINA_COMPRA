import express from 'express';
import { registerUser, loginUser, verifyToken, updateDisplayName } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/verify', authMiddleware, verifyToken);
router.get('/profile', authMiddleware, verifyToken);

// ESTA ES LA RUTA CORRECTA PARA displayName:
router.put('/:userId/displayName', updateDisplayName);

export default router;