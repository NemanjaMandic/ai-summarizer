import type { Response } from 'express';

export class AiNotConfiguredError extends Error {
  constructor() {
    super('AI key is not configured');
  }
}

export class LocalModelUnavailableError extends Error {
  constructor(public readonly model: string) {
    super(`Local model ${model} is not available`);
  }
}

// https://developers.openai.com/api/docs/guides/error-codes
const BILLING_ERROR_CODES = [
  'credit_balance_exhausted',
  'organization_spend_limit_exceeded',
  'project_spend_limit_exceeded',
  'api_key_spend_limit_exceeded',
  'organization_usage_limit_exceeded',
];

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

  if (error instanceof LocalModelUnavailableError) {
    return res.status(503).json({
      error: `Lokalni model nije dostupan. Pokrenite Ollama i preuzmite model komandom: ollama pull ${error.model}`,
    });
  }

  console.error('[AI_API_ERROR]:', error instanceof Error ? error.message : error);

  // OpenAI vraća 429 i kada na nalogu nema kredita, pa se to razlikuje po kodu greške.
  const status = getErrorStatus(error);
  if (status === 402 || BILLING_ERROR_CODES.includes((error as { code?: string })?.code ?? '')) {
    return res.status(503).json({
      error:
        'Na AI nalogu nema kredita ili je dostignut limit potrošnje. Dopunite nalog ili izaberite drugi režim.',
    });
  }

  switch (status) {
    case 429:
      return res.status(429).json({ error: 'Server je trenutno preopterećen. Pokušajte kasnije.' });
    case 401:
    case 403:
      return res.status(503).json({
        error: 'AI ključ nije ispravan ili nema potrebnu dozvolu. Proverite „AI podešavanja“.',
      });
    default:
      return res.status(500).json({ error: 'Interna greška na serveru.' });
  }
};
