import Cart from '../models/Cart.js';  // tu modelo

export const addProductToCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;
        const newItem = new Cart({ userId, productId, quantity });
        await newItem.save();
        res.status(201).json({ message: 'Producto agregado al carrito', item: newItem });
    } catch (error) {
        res.status(500).json({ message: 'Error al agregar producto', error });
    }
};

export const getCartByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const cartItems = await Cart.find({ userId }).populate('productId');
        res.json(cartItems);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener carrito', error });
    }
};

export const updateCartItem = async (req, res) => {
    try {
        const { id } = req.params; // id del item en carrito
        const { quantity } = req.body;

        if (quantity < 1) return res.status(400).json({ message: 'Cantidad inválida' });

        const updatedItem = await Cart.findByIdAndUpdate(
            id,
            { quantity },
            { new: true }
        );

        if (!updatedItem) return res.status(404).json({ message: 'Item no encontrado' });

        res.json({ message: 'Cantidad actualizada', item: updatedItem });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar cantidad', error });
    }
};

export const deleteCartItem = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedItem = await Cart.findByIdAndDelete(id);

        if (!deletedItem) return res.status(404).json({ message: 'Item no encontrado' });

        res.json({ message: 'Item eliminado', item: deletedItem });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar item', error });
    }
};

export const clearCartByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        await Cart.deleteMany({ userId });
        res.json({ message: 'Carrito vaciado' });
    } catch (error) {
        res.status(500).json({ message: 'Error al vaciar carrito', error });
    }
};

