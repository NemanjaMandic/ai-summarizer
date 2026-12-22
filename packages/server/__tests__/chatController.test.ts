import type { Request, Response } from 'express';
import { type DeepMockProxy, mockReset } from 'jest-mock-extended';
import { mockOpenAICreate } from '../__mocks__/openai';
import { chatController } from '../controllers/chatController';
import type { PrismaClient } from '../generated/prisma';
import { aiSettingsRepository } from '../repositories/aiSettings';
import { clearConversations } from '../repositories/conversation';
import { prisma } from '../repositories/prisma';

jest.mock('../repositories/prisma');
jest.mock('../repositories/aiSettings', () => ({
  aiSettingsRepository: { getSettings: jest.fn() },
}));

const prismaMock = prisma as unknown as DeepMockProxy<PrismaClient>;

const conversationId = '3f2a9c1e-5b7d-4e8a-9c21-7d4e5f6a8b90';

const createResponse = () =>
  ({ status: jest.fn().mockReturnThis(), json: jest.fn() }) as unknown as Response;

const createRequest = (body: unknown) => ({ body }) as Request;

describe('Chat Controller Unit Tests', () => {
  let res: Response;

  beforeEach(() => {
    mockReset(prismaMock);
    jest
      .mocked(aiSettingsRepository.getSettings)
      .mockReturnValue({ mode: 'api', openaiApiKey: 'test-key', hfToken: 'test-token' });
    mockOpenAICreate.mockReset();
    clearConversations();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    res = createResponse();

    prismaMock.product.findMany.mockResolvedValue([
      {
        id: 1,
        name: 'Laptop Vento Air 14',
        description: 'Lagan laptop.',
        price: 94990,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    (prismaMock.review.groupBy as jest.Mock).mockResolvedValue([
      { productId: 1, _avg: { rating: 4.25 }, _count: 4 },
    ]);
  });

  afterEach(() => jest.restoreAllMocks());

  it('treba da vrati HTTP 200 i AI odgovor kada je zahtev uspesan', async () => {
    mockOpenAICreate.mockResolvedValueOnce({
      id: 'resp-1',
      output_text: 'Garancija je 24 meseca.',
    });

    await chatController.sendMessage(
      createRequest({ prompt: 'Koliko traje garancija?', conversationId }),
      res,
    );

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Garancija je 24 meseca.',
      simulated: false,
    });
  });

  it('treba da posalje modelu pravila prodavnice i proizvode iz baze', async () => {
    mockOpenAICreate.mockResolvedValueOnce({ id: 'resp-1', output_text: 'Zdravo!' });

    await chatController.sendMessage(createRequest({ prompt: 'Zdravo', conversationId }), res);

    const payload = mockOpenAICreate.mock.calls[0][0];
    expect(payload).toMatchObject({
      model: 'gpt-6-luna',
      temperature: 0.2,
      max_output_tokens: 300,
      reasoning: { effort: 'none' },
    });
    expect(payload.instructions).toContain('24 months for all devices');
    expect(payload.instructions).toContain('**Laptop Vento Air 14**: 94990 RSD, rated 4.3/5');
    expect(payload.instructions).not.toContain('{{');
  });

  it('treba da nastavi razgovor preko prethodnog odgovora', async () => {
    mockOpenAICreate
      .mockResolvedValueOnce({ id: 'resp-1', output_text: 'Prvi' })
      .mockResolvedValueOnce({ id: 'resp-2', output_text: 'Drugi' });

    await chatController.sendMessage(createRequest({ prompt: 'Prvo', conversationId }), res);
    await chatController.sendMessage(createRequest({ prompt: 'Drugo', conversationId }), res);

    expect(mockOpenAICreate.mock.calls[0][0].previous_response_id).toBeNull();
    expect(mockOpenAICreate.mock.calls[1][0].previous_response_id).toBe('resp-1');
  });

  it('treba da vrati HTTP 400 bez poziva modela kada je poruka prazna', async () => {
    await chatController.sendMessage(createRequest({ prompt: '   ', conversationId }), res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(mockOpenAICreate).not.toHaveBeenCalled();
  });

  it('treba da vrati HTTP 429 kada OpenAI vrati Rate Limit gresku', async () => {
    mockOpenAICreate.mockRejectedValueOnce(
      Object.assign(new Error('Rate limit exceeded'), { status: 429 }),
    );

    await chatController.sendMessage(createRequest({ prompt: 'Zdravo', conversationId }), res);

    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Server je trenutno preopterećen. Pokušajte kasnije.',
    });
  });

  it('treba da razlikuje potrosen kredit od Rate Limit greske', async () => {
    mockOpenAICreate.mockRejectedValueOnce(
      Object.assign(new Error('No credits'), { status: 429, code: 'credit_balance_exhausted' }),
    );

    await chatController.sendMessage(createRequest({ prompt: 'Zdravo', conversationId }), res);

    expect(res.status).toHaveBeenCalledWith(503);
    expect(res.json).toHaveBeenCalledWith({
      error:
        'Na AI nalogu nema kredita ili je dostignut limit potrošnje. Dopunite nalog ili izaberite drugi režim.',
    });
  });

  it('treba da u demo rezimu vrati oznacen pripremljen odgovor bez poziva modela', async () => {
    jest.mocked(aiSettingsRepository.getSettings).mockReturnValue({ mode: 'demo' });

    await chatController.sendMessage(
      createRequest({ prompt: 'Kolika je garancija?', conversationId }),
      res,
    );

    expect(res.json).toHaveBeenCalledWith({
      message: expect.stringContaining('24 meseca'),
      simulated: true,
    });
    expect(mockOpenAICreate).not.toHaveBeenCalled();
  });

  it('treba da vrati HTTP 503 bez poziva modela kada kljuc nije unet', async () => {
    jest.mocked(aiSettingsRepository.getSettings).mockReturnValue({ mode: 'api' });

    await chatController.sendMessage(createRequest({ prompt: 'Zdravo', conversationId }), res);

    expect(res.status).toHaveBeenCalledWith(503);
    expect(mockOpenAICreate).not.toHaveBeenCalled();
  });

  it('treba da vrati HTTP 500 bez detalja za ostale greske', async () => {
    mockOpenAICreate.mockRejectedValueOnce(new Error('tajni detalj'));

    await chatController.sendMessage(createRequest({ prompt: 'Zdravo', conversationId }), res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Interna greška na serveru.' });
  });
});
