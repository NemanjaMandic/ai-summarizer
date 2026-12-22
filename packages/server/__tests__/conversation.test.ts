import {
  clearConversation,
  getLastResponseId,
  setLastResponseId,
} from '../repositories/conversation';

describe('Conversation Repository In-Memory Tests', () => {
  const testSessionId = 'session-999';

  beforeEach(() => {
    clearConversation(testSessionId);
  });

  it('treba da vrati null za potpuno novu konverzaciju', () => {
    expect(getLastResponseId('non-existent-session')).toBeNull();
  });

  it('treba da uspesno sacuva i vrati prethodni responseId', () => {
    setLastResponseId(testSessionId, 'resp-test-123');

    expect(getLastResponseId(testSessionId)).toBe('resp-test-123');
  });
});
