import { pool } from '../config/database.js';

// Obtener perfil por ID de usuario
export const getProfileByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        if (!userId) {
            return res.status(400).json({ error: 'ID de usuario requerido' });
        }

        console.log('Buscando perfil para usuario:', userId);
        const [rows] = await pool.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
        
        if (rows.length === 0) {
            console.log('Perfil no encontrado, creando uno nuevo');
            // Si no existe el perfil, crear uno vacío
            const [result] = await pool.query(
                'INSERT INTO profiles (user_id) VALUES (?)',
                [userId]
            );
            return res.json({
                id: result.insertId,
                user_id: userId,
                phone: '',
                address: '',
                dni: '',
                profile_pic: null
            });
        }
        
        console.log('Perfil encontrado:', rows[0]);
        res.json(rows[0]);
    } catch (error) {
        console.error('Error detallado al obtener perfil:', error);
        res.status(500).json({ error: 'Error al obtener perfil', details: error.message });
    }
};

// Crear nuevo perfil
export const createProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        const { phone, address, dni, profilePic } = req.body;

        if (!userId) {
            return res.status(400).json({ error: 'ID de usuario requerido' });
        }

        // Verificar si ya existe un perfil
        const [existing] = await pool.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'El perfil ya existe' });
        }

        // Crear nuevo perfil
        const [result] = await pool.query(
            'INSERT INTO profiles (user_id, phone, address, dni, profile_pic) VALUES (?, ?, ?, ?, ?)',
            [userId, phone || '', address || '', dni || '', profilePic || null]
        );

        res.status(201).json({
            id: result.insertId,
            user_id: userId,
            phone: phone || '',
            address: address || '',
            dni: dni || '',
            profile_pic: profilePic || null
        });
    } catch (error) {
        console.error('Error al crear perfil:', error);
        res.status(500).json({ error: 'Error al crear perfil' });
    }
};

// Actualizar perfil
export const updateProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        const { phone, address, dni, profilePic } = req.body;

        console.log('Actualizando perfil para usuario:', userId);
        console.log('Datos recibidos:', {
            phone,
            address,
            dni,
            hasProfilePic: !!profilePic,
            profilePicLength: profilePic ? profilePic.length : 0
        });

        if (!userId) {
            return res.status(400).json({ error: 'ID de usuario requerido' });
        }

        // Validar datos
        if (phone && phone.length !== 9) {
            return res.status(400).json({ error: 'El teléfono debe tener 9 dígitos' });
        }
        if (dni && dni.length !== 7) {
            return res.status(400).json({ error: 'El DNI debe tener 7 dígitos' });
        }

        // Verificar si existe el perfil
        const [existing] = await pool.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
        console.log('Perfil existente:', existing[0]);

        if (existing.length === 0) {
            console.log('Perfil no encontrado, creando uno nuevo');
            try {
                const [result] = await pool.query(
                    'INSERT INTO profiles (user_id, phone, address, dni, profile_pic) VALUES (?, ?, ?, ?, ?)',
                    [userId, phone || '', address || '', dni || '', profilePic || null]
                );

                return res.json({
                    id: result.insertId,
                    user_id: userId,
                    phone: phone || '',
                    address: address || '',
                    dni: dni || '',
                    profile_pic: profilePic || null
                });
            } catch (error) {
                console.error('Error al crear perfil:', error);
                return res.status(500).json({ 
                    error: 'Error al crear perfil', 
                    details: error.message,
                    code: error.code
                });
            }
        }

        // Preparar los datos para actualizar
        const updateData = {
            phone: phone || existing[0].phone,
            address: address || existing[0].address,
            dni: dni || existing[0].dni,
            profilePic: profilePic || existing[0].profile_pic
        };

        console.log('Datos a actualizar:', {
            ...updateData,
            profilePicLength: updateData.profilePic ? updateData.profilePic.length : 0
        });

        try {
            // Actualizar perfil
            const [result] = await pool.query(
                'UPDATE profiles SET phone = ?, address = ?, dni = ?, profile_pic = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?',
                [updateData.phone, updateData.address, updateData.dni, updateData.profilePic, userId]
            );

            console.log('Resultado de la actualización:', result);

            if (result.affectedRows === 0) {
                throw new Error('No se pudo actualizar el perfil');
            }

            // Verificar que la actualización fue exitosa
            const [updated] = await pool.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
            console.log('Perfil actualizado:', updated[0]);

            res.json({
                user_id: userId,
                phone: updateData.phone,
                address: updateData.address,
                dni: updateData.dni,
                profile_pic: updateData.profilePic,
                updated_at: new Date()
            });
        } catch (error) {
            console.error('Error al actualizar perfil:', error);
            return res.status(500).json({ 
                error: 'Error al actualizar perfil', 
                details: error.message,
                code: error.code
            });
        }
    } catch (error) {
        console.error('Error general:', error);
        res.status(500).json({ 
            error: 'Error al procesar la solicitud', 
            details: error.message,
            code: error.code
        });
    }
};

// Modificar la tabla para usar MEDIUMTEXT
const alterTableQuery = `
    ALTER TABLE profiles 
    MODIFY COLUMN profile_pic MEDIUMTEXT
`;

// ... rest of the code ... 