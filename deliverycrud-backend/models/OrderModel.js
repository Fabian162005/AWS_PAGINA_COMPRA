import db from '../database/db.js';

export async function createOrder(orderData, items) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [orderResult] = await conn.execute(
      `INSERT INTO orders (user_id, total, delivery_address, contact_name, contact_phone, contact_email, payment_method, status, notes, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        orderData.user_id,
        orderData.total,
        orderData.delivery_address,
        orderData.contact_name,
        orderData.contact_phone,
        orderData.contact_email,
        orderData.payment_method,
        orderData.status,
        orderData.notes
      ]
    );

    const orderId = orderResult.insertId;

    const itemQueries = items.map(item =>
      conn.execute(
        `INSERT INTO order_items (order_id, item_id, category_type, quantity, price, created_at) 
         VALUES (?, ?, ?, ?, ?, NOW())`,
        [orderId, item.item_id, item.category_type, item.quantity, item.price]
      )
    );

    await Promise.all(itemQueries);
    await conn.commit();
    return { success: true, orderId };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}