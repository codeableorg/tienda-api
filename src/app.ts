import express from 'express';
import { pool } from './db.ts';

const app = express();

app.get('/products', async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM products ORDER BY id');
  res.json(rows);
});

app.get('/products/:id', async (req, res) => {
  const { id: productId } = req.params;
  const { rows } = await pool.query('SELECT * FROM products WHERE id = $1', [
    productId
  ]);

  const product = rows[0];

  if (!product) {
    res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(product);
});

app.listen(3000, (error) => {
  if (error) throw error;
  console.log('API EN http://localhost:3000');
});
