import type { Request, Response } from 'express';
import { productRepository } from '../repositories/product';

const getProducts = async (_req: Request, res: Response) => {
  res.json(await productRepository.getProducts());
};

const getProduct = async (req: Request, res: Response) => {
  const productId = Number(req.params.id);
  if (!Number.isInteger(productId)) {
    res.status(400).json({ error: 'Invalid product ID' });
    return;
  }

  const product = await productRepository.getProductWithRating(productId);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json(product);
};

export const productController = { getProducts, getProduct };
