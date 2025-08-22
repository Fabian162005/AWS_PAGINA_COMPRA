import db from '../models/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../config/database.js';

// Registro de usuario
export const registerUser = async (req, res) => {
    const { displayName, email, password, photo_URL } = req.body;

    try {
        const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'El correo ya está registrado' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            'INSERT INTO users (displayName, email, password_hash, photo_URL, createdAt) VALUES (?, ?, ?, ?, NOW())',
            [displayName, email, hashedPassword, photo_URL]
        );

        res.status(201).json({ message: 'Usuario registrado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al registrar usuario', error });
    }
};

// Login de usuario
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [result] = await db.query(
            'SELECT id, displayName, email, password_hash, photo_URL FROM users WHERE email = ?',
            [email]
        );

        if (result.length === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        const user = result[0];
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }

        const token = jwt.sign(
            { userId: user.id, displayName: user.displayName },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.status(200).json({
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                displayName: user.displayName,
                email: user.email,
                photo_URL: user.photo_URL
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al iniciar sesión', error });
    }
};

// Verificar token y devolver información del usuario
export const verifyToken = async (req, res) => {
    try {
        const [result] = await db.query(
            'SELECT id, displayName, email, photo_URL FROM users WHERE id = ?',
            [req.user.userId]
        );

        if (result.length === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        const user = result[0];
        res.status(200).json({
            user: {
                id: user.id,
                displayName: user.displayName,
                email: user.email,
                photo_URL: user.photo_URL
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al verificar token', error });
    }
};

export const updateDisplayName = async (req, res) => {
    try {
        const { userId } = req.params;
        const { displayName } = req.body;
        if (!userId || !displayName) {
            return res.status(400).json({ error: 'Faltan datos' });
        }
        await db.query('UPDATE users SET displayName = ? WHERE id = ?', [displayName, userId]);
        res.json({ success: true, displayName });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar el nombre', details: error.message });
    }
};