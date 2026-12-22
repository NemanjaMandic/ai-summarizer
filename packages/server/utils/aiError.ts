import type { Response } from 'express';

export class AiNotConfiguredError extends Error {
  constructor() {
    super('AI key is not configured');
  }
}

// The OpenAI SDK puts the HTTP status on the error, the Hugging Face SDK on error.httpResponse.
const getErrorStatus = (error: unknown): number | undefined => {
  const { status, httpResponse } = (error ?? {}) as {
    status?: number;
    httpResponse?: { status?: number };
  };
  return status ?? httpResponse?.status;
};

export const sendAiError = (res: Response, error: unknown) => {
  if (error instanceof AiNotConfiguredError) {
    return res
      .status(503)
      .json({ error: 'AI još nije podešen. Unesite ključ na stranici „AI podešavanja“.' });
  }

  console.error('[AI_API_ERROR]:', error instanceof Error ? error.message : error);

  // OpenAI vraća 429 i kada na nalogu nema kredita, pa se to razlikuje po tipu greške.
  const status = getErrorStatus(error);
  if (status === 402 || (error as { type?: string })?.type === 'insufficient_quota') {
    return res
      .status(503)
      .json({ error: 'Na AI nalogu nema kredita. Dopunite nalog pa pokušajte ponovo.' });
  }

  switch (status) {
    case 429:
      return res.status(429).json({ error: 'Server je trenutno preopterećen. Pokušajte kasnije.' });
    case 401:
    case 403:
      return res
        .status(503)
        .json({
          error: 'AI ključ nije ispravan ili nema potrebnu dozvolu. Proverite „AI podešavanja“.',
        });
    default:
      return res.status(500).json({ error: 'Interna greška na serveru.' });
  }
};
