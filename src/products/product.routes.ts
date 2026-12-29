import { Router } from 'express';
import * as productController from './product.controller.ts';

export const productRouter = Router();

productRouter.get('/', productController.getAll);
productRouter.get('/:id', productController.getOne);
