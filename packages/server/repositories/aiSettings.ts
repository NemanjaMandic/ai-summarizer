import { existsSync, readFileSync, writeFileSync } from 'fs';
import path from 'path';
import type { AI_MODES } from '../constants';

export type AiSettings = {
  mode: (typeof AI_MODES)[number];
  openaiApiKey?: string;
  hfToken?: string;
};

// Podešavanja uneta preko sajta. Fajl je u .gitignore i ne napušta server.
const SETTINGS_FILE = path.join(__dirname, '..', '.ai-settings.json');

const readSavedSettings = (): Partial<AiSettings> => {
  if (!existsSync(SETTINGS_FILE)) return {};
  return JSON.parse(readFileSync(SETTINGS_FILE, 'utf-8'));
};

// Ključ sa sajta ima prednost nad ključem iz .env fajla.
const getSettings = (): AiSettings => {
  const saved = readSavedSettings();
  return {
    mode: saved.mode ?? 'local',
    openaiApiKey: saved.openaiApiKey || process.env.OPENAI_API_KEY,
    hfToken: saved.hfToken || process.env.HF_TOKEN,
  };
};

const saveSettings = (settings: Partial<AiSettings>) => {
  const content = JSON.stringify({ ...readSavedSettings(), ...settings });
  writeFileSync(SETTINGS_FILE, content, { mode: 0o600 });
};

export const aiSettingsRepository = { getSettings, saveSettings };
