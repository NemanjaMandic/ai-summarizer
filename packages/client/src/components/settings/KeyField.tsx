import type { UseFormRegisterReturn } from 'react-hook-form';

type KeyFieldProps = {
  label: string;
  purpose: string;
  keyUrl: string;
  isSaved?: boolean;
  registration: UseFormRegisterReturn;
};

export const KeyField = ({ label, purpose, keyUrl, isSaved, registration }: KeyFieldProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={registration.name} className="font-semibold">
          {label}
        </label>
        {isSaved !== undefined && (
          <span className={`text-sm ${isSaved ? 'text-green-700' : 'text-muted-foreground'}`}>
            {isSaved ? 'Unet' : 'Nije unet'}
          </span>
        )}
      </div>
      <input
        {...registration}
        id={registration.name}
        type="password"
        autoComplete="off"
        placeholder={isSaved ? 'Unesite novi ključ da zamenite postojeći' : 'Nalepite ključ'}
        className="rounded-md border px-3 py-2"
      />
      <p className="text-sm text-muted-foreground">
        {purpose}{' '}
        <a href={keyUrl} target="_blank" rel="noreferrer" className="text-blue-700 underline">
          Napravi ključ
        </a>
      </p>
    </div>
  );
};
