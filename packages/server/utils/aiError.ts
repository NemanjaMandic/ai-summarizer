import type { Response } from 'express';

// The OpenAI SDK puts the HTTP status on the error, the Hugging Face SDK on error.httpResponse.
const getErrorStatus = (error: unknown): number | undefined => {
  const { status, httpResponse } = (error ?? {}) as {
    status?: number;
    httpResponse?: { status?: number };
  };
  return status ?? httpResponse?.status;
};

export const sendAiError = (res: Response, error: unknown) => {
  console.error('[AI_API_ERROR]:', error instanceof Error ? error.message : error);

  switch (getErrorStatus(error)) {
    case 429:
      return res.status(429).json({ error: 'Server je trenutno preopterećen. Pokušajte kasnije.' });
    case 401:
    case 403:
      return res.status(503).json({ error: 'AI servis trenutno nije dostupan.' });
    default:
      return res.status(500).json({ error: 'Interna greška na serveru.' });
  }
};
