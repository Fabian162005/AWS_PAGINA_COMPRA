import db from '../models/db.js';

// 📌 Obtener todos los productos
export const getProducts = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM products");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

// 📌 Obtener un producto por ID
export const getProductById = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM products WHERE product_id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Error al obtener producto:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

// 📌 Crear producto
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    if (!name || !price || !stock) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    const [result] = await db.execute(
      "INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)",
      [name, description, price, stock]
    );

    res.status(201).json({
      message: "Producto agregado correctamente",
      product_id: result.insertId,
    });
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

// 📌 Actualizar producto
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock } = req.body;

    const [result] = await db.execute(
      "UPDATE products SET name = ?, description = ?, price = ?, stock = ? WHERE product_id = ?",
      [name, description, price, stock, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json({ message: "Producto actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

// 📌 Eliminar producto
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute("DELETE FROM products WHERE product_id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};
