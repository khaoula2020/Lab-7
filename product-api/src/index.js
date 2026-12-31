import 'dotenv/config';
import express from 'express';
import pool from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import errorHandler from './middlewares/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import { authenticate } from './middlewares/auth.js';
import cors from 'cors';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

async function testConnexion() {
  let connection;
  try {
    connection = await pool.getConnection();
    console.log('Connexion MySQL OK');
  } catch (error) {
    console.log('Erreur MySQL :', error.message);
  } finally {
    if (connection) connection.release();
  }
}

testConnexion();

app.use('/api/auth', authRoutes);
app.use('/api/products', authenticate, productRoutes);
app.use('/api/categories', categoryRoutes);
app.use(errorHandler);

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));