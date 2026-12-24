import { readFile } from 'node:fs/promises';
import { pool } from '../src/db.ts';

for (const file of ['schema.sql', 'seed.sql']) {
  const sql = await readFile(new URL(file, import.meta.url), 'utf8');
  await pool.query(sql);
}

await pool.end();
console.log('Base de datos lista');
