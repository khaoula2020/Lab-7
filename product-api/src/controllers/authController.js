import pool from '../config/db.js';
import { hashPassword } from '../utils/password.js';

export const register = async (req, res) => {
  const { username, email, password } = req.body;
  
  // Vérifier si l'utilisateur existe déjà
  const [existing] = await pool.execute(
    'SELECT id FROM users WHERE email = ? OR username = ?', [email, username]
  );
  if (existing.length > 0) {
    return res.status(409).json({ error: 'User already exists' });
  }

  const hashedPassword = await hashPassword(password);
  const [result] = await pool.execute(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword]
  );

  res.status(201).json({ message: 'User created successfully', id: result.insertId });
};