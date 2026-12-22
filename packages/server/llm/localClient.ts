import OpenAI from 'openai';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';
import { LocalModelUnavailableError } from '../utils/aiError';

export const LOCAL_MODEL = process.env.LOCAL_MODEL || 'llama3.1:8b';

// Ollama ima isti API kao OpenAI, pa se koristi isti SDK. Ključ mora da postoji, ali se ne proverava.
const client = new OpenAI({
  baseURL: process.env.OLLAMA_URL || 'http://localhost:11434/v1',
  apiKey: 'ollama',
});

// Ollama ne pamti prethodne odgovore, pa se tok razgovora čuva ovde, pod ID-jem odgovora.
const histories = new Map<string, ChatCompletionMessageParam[]>();

type LocalOptions = {
  prompt: string;
  instructions?: string;
  temperature: number;
  maxTokens: number;
  previousResponseId?: string | null;
};

const generateText = async ({
  prompt,
  instructions,
  temperature,
  maxTokens,
  previousResponseId,
}: LocalOptions) => {
  const messages: ChatCompletionMessageParam[] = [
    ...(histories.get(previousResponseId ?? '') ?? []),
    { role: 'user', content: prompt },
  ];

  try {
    const response = await client.chat.completions.create({
      model: LOCAL_MODEL,
      messages: [{ role: 'system', content: instructions ?? '' }, ...messages],
      temperature,
      max_tokens: maxTokens,
    });
    const text = response.choices[0]?.message.content?.trim() ?? '';

    histories.delete(previousResponseId ?? '');
    histories.set(response.id, [...messages, { role: 'assistant', content: text }]);

    return { id: response.id, text };
  } catch (error) {
    // 404 znači da Ollama radi, ali model nije preuzet.
    if (
      error instanceof OpenAI.APIConnectionError ||
      (error instanceof OpenAI.APIError && error.status === 404)
    ) {
      throw new LocalModelUnavailableError(LOCAL_MODEL);
    }
    throw error;
  }
};

export const localClient = { generateText };
