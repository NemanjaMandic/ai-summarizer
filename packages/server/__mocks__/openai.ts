export const mockOpenAICreate = jest.fn();

const mockOpenAI = jest.fn().mockImplementation(() => ({
  responses: {
    create: mockOpenAICreate,
  },
}));

export default mockOpenAI;
