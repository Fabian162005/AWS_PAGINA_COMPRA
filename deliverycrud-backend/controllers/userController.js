// controllers/userController.js

import db from '../models/db.js';

import bcrypt from 'bcrypt';



// 📌 Registro de usuario

export const registerUser = async (req, res) => {

 const { name, email, password, rol } = req.body;



 try {

  // 1) ¿Existe el correo?

  const [existing] = await db.query(

   'SELECT user_id FROM users WHERE email = ?',

   [email]

  );

  if (existing.length > 0) {

   return res.status(400).json({ message: 'El correo ya está registrado' });

  }



  // 2) Hash de contraseña

  const hashedPassword = await bcrypt.hash(password, 10);



  // 3) Rol final (por defecto USUARIO, y siempre MAYÚSCULAS)

  //  Acepta únicamente USUARIO o ADMIN; cualquier otro valor cae a USUARIO.

  let rolFinal = (rol || 'USUARIO').toUpperCase();

  if (!['USUARIO', 'ADMIN'].includes(rolFinal)) {

   rolFinal = 'USUARIO';

  }



  // 4) Insert

  await db.query(

   'INSERT INTO users (name, email, password, rol) VALUES (?, ?, ?, ?)',

   [name, email, hashedPassword, rolFinal]

  );



  res.status(201).json({

   message: '✅ Usuario registrado correctamente',

   user: { name, email, rol: rolFinal },

  });

 } catch (error) {

  console.error('❌ Error en registerUser:', error);

  res.status(500).json({ message: 'Error al registrar usuario', error });

 }

};



// 📌 Login de usuario (sin JWT)

export const loginUser = async (req, res) => {

 const { email, password, rol } = req.body;



 try {

  const [result] = await db.query(

   'SELECT user_id, name, email, password, rol FROM users WHERE email = ?',

   [email]

  );



  if (result.length === 0) {

   return res.status(404).json({ message: 'Usuario no encontrado' });

  }



  const user = result[0];



  // Validar password

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {

   return res.status(401).json({ message: 'Contraseña incorrecta' });

  }



  // Validar rol SOLO si lo envías desde el frontend

  if (rol && rol.toUpperCase() !== user.rol.toUpperCase()) {

   return res.status(403).json({ message: 'No tienes permiso con este rol' });

  }



  // Respuesta final (sin token)

  res.status(200).json({

   message: '✅ Login exitoso',

   user: {

    id: user.user_id,

    name: user.name,

    email: user.email,

    rol: user.rol, // "USUARIO" o "ADMIN"

   },

  });

 } catch (error) {

  console.error('❌ Error en loginUser:', error);

  res.status(500).json({ message: 'Error al iniciar sesión', error });

 }

};



