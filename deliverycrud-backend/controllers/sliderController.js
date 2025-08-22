import pool from '../models/db.js'; // tu conexión a la base de datos

export const getSliderImages = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM slider_images');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener las imágenes' });
    }
};
