import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const pool = mysql.createPool({
    host: 'dbnizama.cvd3mh6xvkcf.us-east-1.rds.amazonaws.com',
    user: 'admin',
    password: '',
    database: 'tienda_aws',
    port: 3307,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Función para probar la conexión
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Conexión a la base de datos establecida correctamente');
        connection.release();
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error);
        // Intentar reconectar después de 5 segundos
        setTimeout(testConnection, 5000);
    }
};

// Probar la conexión al iniciar
testConnection();
