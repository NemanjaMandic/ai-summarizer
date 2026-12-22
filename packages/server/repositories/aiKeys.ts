import { existsSync, readFileSync, writeFileSync } from 'fs';
import path from 'path';

export type AiKeys = {
  openaiApiKey?: string;
  hfToken?: string;
};

// Ključevi uneti preko sajta. Fajl je u .gitignore i ne napušta server.
const KEYS_FILE = path.join(__dirname, '..', '.ai-keys.json');

const readSavedKeys = (): AiKeys => {
  if (!existsSync(KEYS_FILE)) return {};
  return JSON.parse(readFileSync(KEYS_FILE, 'utf-8'));
};

// Ključ sa sajta ima prednost nad ključem iz .env fajla.
const getKeys = (): AiKeys => {
  const saved = readSavedKeys();
  return {
    openaiApiKey: saved.openaiApiKey || process.env.OPENAI_API_KEY,
    hfToken: saved.hfToken || process.env.HF_TOKEN,
  };
};

const saveKeys = (keys: AiKeys) => {
  writeFileSync(KEYS_FILE, JSON.stringify({ ...readSavedKeys(), ...keys }), { mode: 0o600 });
};

export const aiKeysRepository = { getKeys, saveKeys };
