import type { NextFunction, Request, Response } from 'express';
import { aiSettingsSchema } from '../constants';
import { aiSettingsRepository } from '../repositories/aiSettings';
import { clearConversations } from '../repositories/conversation';

const LOCAL_ADDRESSES = ['127.0.0.1', '::1', '::ffff:127.0.0.1'];

// Prodavnica nema prijavu, pa podešavanja mogu da se menjaju samo sa istog računara.
const requireLocal = (req: Request, res: Response, next: NextFunction) => {
  if (!LOCAL_ADDRESSES.includes(req.socket.remoteAddress ?? '')) {
    res.status(403).json({ error: 'Podešavanja su dostupna samo na računaru sa serverom.' });
    return;
  }
  next();
};

// Za ključeve vraća samo da li postoje, nikada sam ključ.
const getSettings = (_req: Request, res: Response) => {
  const { mode, openaiApiKey, hfToken } = aiSettingsRepository.getSettings();
  res.json({ mode, hasOpenaiApiKey: Boolean(openaiApiKey), hasHfToken: Boolean(hfToken) });
};

const saveSettings = (req: Request, res: Response) => {
  const { success, data } = aiSettingsSchema.safeParse(req.body);
  if (!success) {
    res.status(400).json({ error: 'Podešavanja nisu u ispravnom formatu.' });
    return;
  }

  // ID-jevi prethodnih odgovora važe samo za režim u kome su nastali.
  if (data.mode && data.mode !== aiSettingsRepository.getSettings().mode) {
    clearConversations();
  }
  aiSettingsRepository.saveSettings(data);
  getSettings(req, res);
};

export const settingsController = { requireLocal, getSettings, saveSettings };
