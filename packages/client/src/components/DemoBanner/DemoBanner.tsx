import { useAiSettingsApi } from '../settings/api/useAiSettingsApi';

export const DemoBanner = () => {
  const { data: settings } = useAiSettingsApi();

  if (settings?.mode !== 'demo') return null;

  return (
    <p className="bg-amber-100 px-4 py-2 text-center text-sm text-amber-900">
      Demo režim: odgovori chatbota i sažeci su unapred pripremljeni, ne pravi ih AI model.
    </p>
  );
};
