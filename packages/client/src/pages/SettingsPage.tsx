import { useForm } from 'react-hook-form';
import { KeyField } from '@/components/settings/KeyField';
import {
  type AiMode,
  type AiSettingsForm,
  useAiSettingsApi,
  useSaveAiSettingsMutationApi,
} from '@/components/settings/api/useAiSettingsApi';
import { Button } from '@/components/ui/button';
import { getApiErrorMessage } from '@/lib/apiError';

const MODES: { value: AiMode; label: string; description: string }[] = [
  {
    value: 'local',
    label: 'Lokalni model',
    description: 'Besplatno. LLaMA 3.1 radi na ovom računaru, preko programa Ollama.',
  },
  {
    value: 'api',
    label: 'OpenAI i Hugging Face',
    description: 'Plaća se po upotrebi. Potrebni su ključevi i kredit na oba naloga.',
  },
  {
    value: 'demo',
    label: 'Demo režim',
    description: 'Besplatno, bez AI modela. Odgovori su pripremljeni i označeni kao simulirani.',
  },
];

export const SettingsPage = () => {
  const { data: settings } = useAiSettingsApi();
  const { mutate, isPending, isSuccess, error } = useSaveAiSettingsMutationApi();
  const { register, handleSubmit, reset, watch, formState } = useForm<AiSettingsForm>({
    defaultValues: { mode: 'local', openaiApiKey: '', hfToken: '' },
    values: settings && { mode: settings.mode, openaiApiKey: '', hfToken: '' },
  });

  // Prazna polja se ne šalju, pa ostaje ključ koji je već sačuvan.
  const onSubmit = (values: AiSettingsForm) => {
    const filled = Object.entries(values).filter(([, value]) => value.trim());
    mutate(Object.fromEntries(filled), {
      onSuccess: ({ mode }) => reset({ mode, openaiApiKey: '', hfToken: '' }),
    });
  };

  return (
    <div className="max-w-xl">
      <h1 className="mb-6 text-2xl font-bold">AI podešavanja</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-semibold">Odakle stižu AI odgovori</legend>
          {MODES.map(({ value, label, description }) => (
            <label
              key={value}
              className="flex cursor-pointer gap-3 rounded-xl border p-4 has-checked:border-blue-600 has-checked:bg-blue-50"
            >
              <input {...register('mode')} type="radio" value={value} className="mt-1 self-start" />
              <span>
                <span className="block font-medium">{label}</span>
                <span className="block text-sm text-muted-foreground">{description}</span>
              </span>
            </label>
          ))}
        </fieldset>

        {watch('mode') === 'api' && (
          <>
            <p className="text-sm text-muted-foreground">
              Ključevi se čuvaju samo na serveru i ne prikazuju se ponovo na sajtu.
            </p>
            <KeyField
              label="OpenAI ključ"
              purpose="Potreban je za chatbot."
              keyUrl="https://platform.openai.com/api-keys"
              isSaved={settings?.hasOpenaiApiKey}
              registration={register('openaiApiKey')}
            />
            <KeyField
              label="Hugging Face token"
              purpose="Potreban je za sumarizaciju recenzija, sa dozvolom „Inference Providers“."
              keyUrl="https://huggingface.co/settings/tokens"
              isSaved={settings?.hasHfToken}
              registration={register('hfToken')}
            />
          </>
        )}

        <div className="flex items-center gap-4">
          <Button disabled={!formState.isDirty || isPending} className="cursor-pointer">
            Sačuvaj
          </Button>
          {isSuccess && !formState.isDirty && <p className="text-green-700">Sačuvano.</p>}
          {error && (
            <p className="text-red-600">
              {getApiErrorMessage(error, 'Podešavanja nisu sačuvana. Pokušajte ponovo.')}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
