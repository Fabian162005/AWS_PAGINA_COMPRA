import express from 'express';
import {
    addProductToCart,
    getCartByUser,
    updateCartItem,
    deleteCartItem,
    clearCartByUser
} from '../controllers/cartController.js';

const router = express.Router();

router.post('/add', addProductToCart);
router.get('/user/:userId', getCartByUser);
router.put('/:id', updateCartItem);
router.delete('/:id', deleteCartItem);
router.delete('/user/:userId', clearCartByUser);

export default router;
