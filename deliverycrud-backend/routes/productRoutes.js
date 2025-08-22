import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/ProductController.js";

const router = express.Router();

// 📌 Rutas CRUD
router.get("/", getProducts); // Todos los productos
router.get("/:id", getProductById); // Producto por ID
router.post("/", createProduct); // Crear producto
router.put("/:id", updateProduct); // Actualizar producto
router.delete("/:id", deleteProduct); // Eliminar producto

export default router;
