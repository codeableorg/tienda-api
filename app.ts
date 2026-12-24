import express from 'express';

const app = express();

const products = [
  { id: 1, name: 'Laptop', priceCents: 129900 },
  { id: 2, name: 'Teclado', priceCents: 8900 },
  { id: 3, name: 'Mouse vertical', priceCents: 4500 }
];

app.get('/products', (_req, res) => {
  res.json(products);
});

app.listen(3000, (error) => {
  if (error) throw error;
  console.log('API EN http://localhost:3000');
});
