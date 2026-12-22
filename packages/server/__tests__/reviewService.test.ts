import type { Request, Response } from 'express';
import { type DeepMockProxy, mockReset } from 'jest-mock-extended';
import { mockChatCompletion } from '../__mocks__/@huggingface/inference';
import { reviewController } from '../controllers/reviewController';
import type { PrismaClient, Product, Review, Summary } from '../generated/prisma';
import { aiSettingsRepository } from '../repositories/aiSettings';
import { prisma } from '../repositories/prisma';
import { reviewService } from '../services/review';

jest.mock('../repositories/prisma');
jest.mock('../repositories/aiSettings', () => ({
  aiSettingsRepository: { getSettings: jest.fn() },
}));

const prismaMock = prisma as unknown as DeepMockProxy<PrismaClient>;

const productId = 1;

const createReview = (id: number, rating: number, content: string | null): Review => ({
  id,
  productId,
  author: 'Kupac',
  rating,
  content,
  createdAt: new Date(),
  updatedAt: new Date(),
});

describe('Review Service Aggregation Tests', () => {
  beforeEach(() => {
    mockReset(prismaMock);
    jest
      .mocked(aiSettingsRepository.getSettings)
      .mockReturnValue({ mode: 'api', openaiApiKey: 'test-key', hfToken: 'test-token' });
    mockChatCompletion.mockReset();
    prismaMock.review.findMany.mockResolvedValue([
      createReview(1, 5, 'Odlican ekran.'),
      createReview(2, 2, 'Baterija je slaba.'),
      createReview(3, 4, null),
    ]);
    (prismaMock.review.aggregate as jest.Mock).mockResolvedValue({
      _avg: { rating: 3.6667 },
      _count: 3,
    });
  });

  it('treba da agregira recenzije i pozove Hugging Face API sa pravilnim payload-om', async () => {
    const summary = 'Uredjaj ima odlican ekran ali slabu bateriju.';
    mockChatCompletion.mockResolvedValueOnce({ choices: [{ message: { content: summary } }] });

    const result = await reviewService.summarizeReviews(productId);

    expect(prismaMock.review.findMany).toHaveBeenCalledWith({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });
    expect(mockChatCompletion).toHaveBeenCalledTimes(1);
    const payload = mockChatCompletion.mock.calls[0][0];
    expect(payload).toMatchObject({
      model: 'meta-llama/Llama-3.1-8B-Instruct',
      temperature: 0.2,
      max_tokens: 500,
    });
    expect(payload.messages[0].content).toContain('3.7 out of 5, based on 3 ratings');
    expect(payload.messages[1].content).toBe('Odlican ekran.\n\nBaterija je slaba.');
    expect(result).toEqual({ summary, simulated: false });
  });

  it('treba da sacuva sazetak na 7 dana', async () => {
    mockChatCompletion.mockResolvedValueOnce({ choices: [{ message: { content: 'Sazetak' } }] });

    await reviewService.summarizeReviews(productId);

    const { create } = prismaMock.summary.upsert.mock.calls[0]![0];
    const lifetime = (create.expiresAt as Date).getTime() - (create.createdAt as Date).getTime();
    expect(create.content).toBe('Sazetak');
    expect(Math.round(lifetime / (24 * 60 * 60 * 1000))).toBe(7);
  });

  it('treba da vrati sacuvani sazetak bez poziva modela', async () => {
    prismaMock.summary.findFirst.mockResolvedValueOnce({ content: 'Sacuvano' } as Summary);

    expect(await reviewService.summarizeReviews(productId)).toEqual({
      summary: 'Sacuvano',
      simulated: false,
    });
    expect(mockChatCompletion).not.toHaveBeenCalled();
  });

  it('treba da u demo rezimu vrati oznacen sazetak i ne sacuva ga', async () => {
    jest.mocked(aiSettingsRepository.getSettings).mockReturnValue({ mode: 'demo' });

    const result = await reviewService.summarizeReviews(productId);

    expect(result.simulated).toBe(true);
    expect(result.summary).toContain('Odlican ekran.');
    expect(mockChatCompletion).not.toHaveBeenCalled();
    expect(prismaMock.summary.upsert).not.toHaveBeenCalled();
  });

  it('ne treba da sacuva prazan odgovor modela', async () => {
    mockChatCompletion.mockResolvedValueOnce({ choices: [] });

    await expect(reviewService.summarizeReviews(productId)).rejects.toThrow();
    expect(prismaMock.summary.upsert).not.toHaveBeenCalled();
  });

  it('treba da vrati HTTP 429 kada Hugging Face vrati Rate Limit gresku', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    prismaMock.product.findUnique.mockResolvedValueOnce({ id: productId } as Product);
    mockChatCompletion.mockRejectedValueOnce(
      Object.assign(new Error('Too many requests'), { httpResponse: { status: 429 } }),
    );
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

    await reviewController.summarizeReviews(
      { params: { id: String(productId) } } as unknown as Request,
      res,
    );

    expect(res.status).toHaveBeenCalledWith(429);
  });
});
