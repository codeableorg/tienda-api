import express from 'express';
import { pool } from './db.ts';
import { productRouter } from './products/product.routes.ts';

const app = express();

app.use('/products', productRouter);

app.listen(3000, (error) => {
  if (error) throw error;
  console.log('API EN http://localhost:3000');
});
