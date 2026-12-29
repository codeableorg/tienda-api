import type { Request, Response } from 'express';
import * as productRepository from './product.repository.ts';

export async function getAll(_req: Request, res: Response) {
  const products = await productRepository.findAll();

  res.json(products);
}

export async function getOne(req: Request, res: Response) {
  const { id: productId } = req.params;

  const product = await productRepository.findById(Number(productId));

  if (!product) {
    res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(product);
}
