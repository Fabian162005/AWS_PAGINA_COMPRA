 import express from 'express';

 import cors from 'cors';

 import path from 'path';

 import dotenv from 'dotenv';

 import { fileURLToPath } from 'url';

 import sliderRoutes from './routes/sliderRoutes.js';

import userRoutes from './routes/userRoutes.js';

 import comidaRoutes from './routes/comidaRoutes.js';

 import tecnologiaRoutes from './routes/tecnologiaRoutes.js';

 import farmaciaRoutes from './routes/farmaciaRoutes.js';

 import mascotaRoutes from './routes/mascotaRoutes.js';

 import cartRoutes from './routes/cartRoutes.js';

 import chatbotRoutes from './routes/useChatbot.js';

 import uploadRoutes from './routes/uploadRoutes.js';

 import profileRoutes from './routes/profileRoutes.js';

 import cardRoutes from './routes/cardRoutes.js';

 import orderRoutes from './routes/orderRoutes.js';

 import { authMiddleware } from './middleware/authMiddleware.js';

 import productRoutes from './routes/productRoutes.js';



 dotenv.config();



 const app = express();

 const __filename = fileURLToPath(import.meta.url);

 const __dirname = path.dirname(__filename);



 // Static

 app.use('/img', express.static(path.join(__dirname, 'public/img')));

 app.use('/uploads', express.static('uploads'));



 app.use(cors());

 app.use(express.json());



 // Rutas

 app.use('/api', sliderRoutes);

 app.use('/api/comida', comidaRoutes);

 app.use('/api/tecnologia', tecnologiaRoutes);

 app.use('/api/farmacia', farmaciaRoutes);

 app.use('/api/mascota', mascotaRoutes);

 app.use('/api/users', userRoutes);

 app.use('/api/cart', cartRoutes);

 app.use('/api', chatbotRoutes);

 app.use('/api', uploadRoutes);

 app.use('/api/profiles', authMiddleware, profileRoutes);

 app.use('/api/cards', cardRoutes);

 app.use('/api/orders', orderRoutes);

 app.use('/api/products', productRoutes);

 
 app.get('/', (req, res) => {

   res.send('API de Delivery funcionando 🚀');

 });



 // Manejo de errores

 app.use((err, req, res, next) => {

   console.error(err.stack);

   res.status(500).json({ error: 'Algo salió mal!' });

 });



 const PORT = process.env.PORT || 8000;

 app.listen(PORT, () => {

  console.log(`Servidor corriendo en puerto ${PORT}`);

 });