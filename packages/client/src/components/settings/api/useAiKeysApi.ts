import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export type AiKeysForm = {
  openaiApiKey: string;
  hfToken: string;
};

type AiKeysStatus = {
  chatbot: boolean;
  summaries: boolean;
};

const queryKey = ['ai-keys'];

export const useAiKeysStatusApi = () => {
  return useQuery({
    queryKey,
    queryFn: async () => (await axios.get<AiKeysStatus>('/api/settings/ai-keys')).data,
  });
};

export const useSaveAiKeysMutationApi = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (keys: Partial<AiKeysForm>) =>
      (await axios.put<AiKeysStatus>('/api/settings/ai-keys', keys)).data,
    onSuccess: (status) => queryClient.setQueryData(queryKey, status),
  });
};
