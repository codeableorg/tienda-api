import express from 'express';
import { pool } from './db.ts';

const app = express();

app.get('/products', async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM products ORDER BY id');
  res.json(rows);
});

app.listen(3000, (error) => {
  if (error) throw error;
  console.log('API EN http://localhost:3000');
});
