import { pool } from '../database/db.js';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

// Función para encriptar datos
const encrypt = (text) => {
    try {
        const iv = crypto.randomBytes(16);
        const key = Buffer.from(process.env.ENCRYPTION_KEY || '12345678901234567890123456789012', 'utf8');
        const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
        let encrypted = cipher.update(text, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return iv.toString('hex') + ':' + encrypted;
    } catch (error) {
        console.error('Error encriptando:', error);
        throw new Error('Error al encriptar los datos');
    }
};

// Función para desencriptar datos
const decrypt = (text) => {
    try {
        const textParts = text.split(':');
        const iv = Buffer.from(textParts.shift(), 'hex');
        const key = Buffer.from(process.env.ENCRYPTION_KEY || '12345678901234567890123456789012', 'utf8');
        const encryptedText = textParts.join(':');
        const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
        let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    } catch (error) {
        console.error('Error desencriptando:', error);
        throw new Error('Error al desencriptar los datos');
    }
};

// Crear una nueva tarjeta
export const createCard = async (req, res) => {
    let connection;
    try {
        // Obtener una conexión del pool
        connection = await pool.getConnection();

        const { user_id, card_type, card_number, card_name, expiry_date, cvv } = req.body;

        // Validar datos requeridos
        if (!user_id || !card_type || !card_number || !card_name || !expiry_date || !cvv) {
            return res.status(400).json({ error: 'Todos los campos son requeridos' });
        }

        // Encriptar datos sensibles
        const encryptedCardNumber = encrypt(card_number);
        const encryptedExpiryDate = encrypt(expiry_date);
        const encryptedCvv = encrypt(cvv);

        const [result] = await connection.query(
            'INSERT INTO cards (user_id, card_type, card_number_encrypted, card_name, expiry_date_encrypted, cvv_encrypted) VALUES (?, ?, ?, ?, ?, ?)',
            [user_id, card_type, encryptedCardNumber, card_name, encryptedExpiryDate, encryptedCvv]
        );

        res.status(201).json({
            id: result.insertId,
            card_type,
            card_name,
            card_number: '••••' + card_number.slice(-4)
        });
    } catch (error) {
        console.error('Error al crear tarjeta:', error);
        res.status(500).json({ 
            error: 'Error al guardar la tarjeta',
            details: error.message 
        });
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// Obtener tarjetas de un usuario
export const getCards = async (req, res) => {
    let connection;
    try {
        connection = await pool.getConnection();
        const { userId } = req.params;
        const [cards] = await connection.query(
            'SELECT id, card_type, card_name, card_number_encrypted FROM cards WHERE user_id = ?',
            [userId]
        );

        // Desencriptar y formatear los números de tarjeta
        const formattedCards = cards.map(card => ({
            ...card,
            card_number: '••••' + decrypt(card.card_number_encrypted).slice(-4)
        }));

        res.json(formattedCards);
    } catch (error) {
        console.error('Error al obtener tarjetas:', error);
        res.status(500).json({ 
            error: 'Error al obtener las tarjetas',
            details: error.message 
        });
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// Eliminar una tarjeta
export const deleteCard = async (req, res) => {
    let connection;
    try {
        connection = await pool.getConnection();
        const { id } = req.params;
        await connection.query('DELETE FROM cards WHERE id = ?', [id]);
        res.json({ message: 'Tarjeta eliminada correctamente' });
    } catch (error) {
        console.error('Error al eliminar tarjeta:', error);
        res.status(500).json({ 
            error: 'Error al eliminar la tarjeta',
            details: error.message 
        });
    } finally {
        if (connection) {
            connection.release();
        }
    }
}; 