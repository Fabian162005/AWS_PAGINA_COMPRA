import mysql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3307,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    await connection.ping(); // testea conexión
    console.log("✅ Conectado a Aurora RDS correctamente");
    connection.release();    // ✅ aquí sí funciona, porque es una conexión real
  } catch (err) {
    console.error("❌ Error al conectar con Aurora RDS:", err);
    process.exit(1);
  }
};


export default pool.promise();
