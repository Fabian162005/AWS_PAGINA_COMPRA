import express from 'express';
import { createCard, getCards, deleteCard } from '../controllers/cardController.js';

const router = express.Router();

// Rutas para tarjetas
router.post('/', createCard);
router.get('/:userId', getCards);
router.delete('/:id', deleteCard);

export default router; 