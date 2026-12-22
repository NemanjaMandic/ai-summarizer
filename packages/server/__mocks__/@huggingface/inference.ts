export const mockChatCompletion = jest.fn();

export const InferenceClient = jest.fn().mockImplementation(() => ({
  chatCompletion: mockChatCompletion,
}));
