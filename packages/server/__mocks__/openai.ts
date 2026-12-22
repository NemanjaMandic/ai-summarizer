export const mockOpenAICreate = jest.fn();
export const mockOllamaCreate = jest.fn();

class APIError extends Error {
  constructor(public readonly status?: number) {
    super('API error');
  }
}

class APIConnectionError extends APIError {}

const mockOpenAI = Object.assign(
  jest.fn().mockImplementation(() => ({
    responses: { create: mockOpenAICreate },
    chat: { completions: { create: mockOllamaCreate } },
  })),
  { APIError, APIConnectionError },
);

export default mockOpenAI;
