const mysql = require('mysql2/promise');
require('dotenv').config();

async function alterProfileTable() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'deliverycrud'
    });

    try {
        await connection.execute(`
            ALTER TABLE profiles 
            MODIFY COLUMN profile_pic MEDIUMTEXT
        `);
        console.log('Tabla profiles modificada exitosamente');
    } catch (error) {
        console.error('Error al modificar la tabla:', error);
    } finally {
        await connection.end();
    }
}

alterProfileTable(); 