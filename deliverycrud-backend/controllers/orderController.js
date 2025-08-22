import db from '../models/db.js';

export const createOrder = async (req, res) => {
  const {
    user_id, total, delivery_address, contact_name, contact_phone,
    contact_email, payment_method, status, notes, items
  } = req.body;

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // Insertar en orders
    const [orderResult] = await conn.query(
      `INSERT INTO orders (user_id, total, delivery_address, contact_name, contact_phone, contact_email, payment_method, status, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [user_id, total, delivery_address, contact_name, contact_phone, contact_email, payment_method, status, notes]
    );
    const orderId = orderResult.insertId;

    // Insertar en order_items
    for (const item of items) {
      await conn.query(
        `INSERT INTO order_items (order_id, item_id, category_type, quantity, price, created_at)
         VALUES (?, ?, ?, ?, ?, NOW())`,
        [orderId, item.item_id, item.category_type, item.quantity, item.price]
      );
    }

    await conn.commit();
    res.json({ success: true, orderId });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: 'Error al guardar el pedido', details: err.message });
  } finally {
    conn.release();
  }
};

export const getOrdersByUser = async (req, res) => {
  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ error: 'userId requerido' });

  try {
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
};