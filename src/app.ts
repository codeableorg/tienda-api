import cors from 'cors';
import express from 'express';
import { productRouter } from './products/product.routes.ts';
import { errorHandler, notFountHandler } from './errors/errorHandler.ts';

const app = express();

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://tienda-web.carlos15erh.workers.dev'
    ]
  })
);

app.use('/products', productRouter);

app.use(notFountHandler);
app.use(errorHandler);

app.listen(3000, (error) => {
  if (error) throw error;
  console.log('API EN http://localhost:3000');
});
