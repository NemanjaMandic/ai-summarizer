import OpenAI, { mockOllamaCreate } from '../__mocks__/openai';
import { localClient } from '../llm/localClient';
import { LocalModelUnavailableError } from '../utils/aiError';

const options = { instructions: 'Uputstvo', temperature: 0.2, maxTokens: 300 };

const createCompletion = (id: string, content: string) => ({
  id,
  choices: [{ message: { content } }],
});

describe('Local Client Unit Tests', () => {
  beforeEach(() => mockOllamaCreate.mockReset());

  it('treba da posalje ceo tok razgovora uz sledece pitanje', async () => {
    mockOllamaCreate
      .mockResolvedValueOnce(createCompletion('a', 'Vento Air 14'))
      .mockResolvedValueOnce(createCompletion('b', '60 Wh'));

    const first = await localClient.generateText({ ...options, prompt: 'Najlaksi laptop?' });
    await localClient.generateText({
      ...options,
      prompt: 'A baterija?',
      previousResponseId: first.id,
    });

    expect(mockOllamaCreate).toHaveBeenLastCalledWith({
      model: 'llama3.1:8b',
      messages: [
        { role: 'system', content: 'Uputstvo' },
        { role: 'user', content: 'Najlaksi laptop?' },
        { role: 'assistant', content: 'Vento Air 14' },
        { role: 'user', content: 'A baterija?' },
      ],
      temperature: 0.2,
      max_tokens: 300,
    });
  });

  it.each([
    ['Ollama nije pokrenuta', new OpenAI.APIConnectionError()],
    ['model nije preuzet', new OpenAI.APIError(404)],
  ])('treba da prijavi nedostupan model kada %s', async (_reason, error) => {
    mockOllamaCreate.mockRejectedValueOnce(error);

    await expect(localClient.generateText({ ...options, prompt: 'Zdravo' })).rejects.toThrow(
      LocalModelUnavailableError,
    );
  });
});
