import type { Product } from '../generated/prisma';
import { prisma } from './prisma';

export type ProductWithRating = Product & {
  averageRating: number | null;
  reviewCount: number;
};

const getProduct = async (productId: number) => {
  return prisma.product.findUnique({
    where: { id: productId },
  });
};

const getProducts = async (): Promise<ProductWithRating[]> => {
  const [products, ratings] = await Promise.all([
    prisma.product.findMany({ orderBy: { id: 'asc' } }),
    prisma.review.groupBy({ by: ['productId'], _avg: { rating: true }, _count: true }),
  ]);
  const ratingByProduct = new Map(ratings.map((rating) => [rating.productId, rating]));

  return products.map((product) => {
    const rating = ratingByProduct.get(product.id);
    return {
      ...product,
      averageRating: rating?._avg.rating ?? null,
      reviewCount: rating?._count ?? 0,
    };
  });
};

const getProductWithRating = async (productId: number): Promise<ProductWithRating | null> => {
  const product = await getProduct(productId);
  if (!product) return null;

  const { _avg, _count } = await prisma.review.aggregate({
    where: { productId },
    _avg: { rating: true },
    _count: true,
  });
  return { ...product, averageRating: _avg.rating, reviewCount: _count };
};

export const productRepository = { getProduct, getProducts, getProductWithRating };
