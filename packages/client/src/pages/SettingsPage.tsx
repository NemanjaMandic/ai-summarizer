import { useForm } from 'react-hook-form';
import { KeyField } from '@/components/settings/KeyField';
import {
  type AiKeysForm,
  useAiKeysStatusApi,
  useSaveAiKeysMutationApi,
} from '@/components/settings/api/useAiKeysApi';
import { Button } from '@/components/ui/button';
import { getApiErrorMessage } from '@/lib/apiError';

export const SettingsPage = () => {
  const { data: status } = useAiKeysStatusApi();
  const { mutate, isPending, isSuccess, error } = useSaveAiKeysMutationApi();
  const { register, handleSubmit, reset, watch } = useForm<AiKeysForm>({
    defaultValues: { openaiApiKey: '', hfToken: '' },
  });

  const hasInput = Object.values(watch()).some((value) => value.trim());

  // Prazna polja se ne šalju, pa ostaje ključ koji je već sačuvan.
  const onSubmit = (values: AiKeysForm) => {
    const filled = Object.entries(values).filter(([, value]) => value.trim());
    mutate(Object.fromEntries(filled), { onSuccess: () => reset() });
  };

  return (
    <div className="max-w-xl">
      <h1 className="mb-2 text-2xl font-bold">AI podešavanja</h1>
      <p className="mb-8 text-muted-foreground">
        Ključevi se čuvaju samo na serveru i ne prikazuju se ponovo na sajtu.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <KeyField
          label="OpenAI ključ"
          purpose="Potreban je za chatbot."
          keyUrl="https://platform.openai.com/api-keys"
          isSaved={status?.chatbot}
          registration={register('openaiApiKey')}
        />
        <KeyField
          label="Hugging Face token"
          purpose="Potreban je za sumarizaciju recenzija, sa dozvolom „Inference Providers“."
          keyUrl="https://huggingface.co/settings/tokens"
          isSaved={status?.summaries}
          registration={register('hfToken')}
        />

        <div className="flex items-center gap-4">
          <Button disabled={!hasInput || isPending} className="cursor-pointer">
            Sačuvaj
          </Button>
          {isSuccess && !hasInput && <p className="text-green-700">Sačuvano.</p>}
          {error && (
            <p className="text-red-600">
              {getApiErrorMessage(error, 'Ključ nije sačuvan. Pokušajte ponovo.')}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
