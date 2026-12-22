import dayjs from 'dayjs';
import type { Review, Summary } from '../generated/prisma';
import { prisma } from './prisma';

const getReviews = async (productId: number, limit?: number): Promise<Review[]> => {
  return prisma.review.findMany({
    where: { productId },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
};

const getRatingStats = async (productId: number) => {
  const { _avg, _count } = await prisma.review.aggregate({
    where: { productId },
    _avg: { rating: true },
    _count: true,
  });
  return { averageRating: _avg.rating, reviewCount: _count };
};

const storeReviewSummary = async (productId: number, summary: string): Promise<Summary> => {
  const now = new Date();
  const expiresAt = dayjs(now).add(7, 'day').toDate();
  const storeData = {
    content: summary,
    productId: productId,
    createdAt: now,
    expiresAt: expiresAt,
  };

  return prisma.summary.upsert({
    where: { productId },
    create: storeData,
    update: storeData,
  });
};

const getReviewSummary = async (productId: number): Promise<string | null> => {
  const summary = await prisma.summary.findFirst({
    where: {
      AND: [{ productId }, { expiresAt: { gt: new Date() } }],
    },
  });
  return summary ? summary.content : null;
};

export const reviewRepository = {
  getReviews,
  getRatingStats,
  storeReviewSummary,
  getReviewSummary,
};
