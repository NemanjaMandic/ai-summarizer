import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export type AiMode = 'local' | 'api' | 'demo';

export type AiSettingsForm = {
  mode: AiMode;
  openaiApiKey: string;
  hfToken: string;
};

type AiSettings = {
  mode: AiMode;
  hasOpenaiApiKey: boolean;
  hasHfToken: boolean;
};

const queryKey = ['ai-settings'];

export const useAiSettingsApi = () => {
  return useQuery({
    queryKey,
    queryFn: async () => (await axios.get<AiSettings>('/api/settings/ai')).data,
  });
};

export const useSaveAiSettingsMutationApi = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: Partial<AiSettingsForm>) =>
      (await axios.put<AiSettings>('/api/settings/ai', settings)).data,
    onSuccess: (settings) => queryClient.setQueryData(queryKey, settings),
  });
};
