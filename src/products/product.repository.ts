import { pool } from '../db.ts';
import type { Product } from './product.types.ts';

export async function findAll() {
  const { rows } = await pool.query<Product>(
    'SELECT * FROM products ORDER BY id'
  );

  return rows;
}

export async function findById(id: number) {
  const { rows } = await pool.query<Product>(
    'SELECT * FROM products WHERE id = $1',
    [id]
  );

  return rows[0];
}
