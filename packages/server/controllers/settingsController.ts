import type { NextFunction, Request, Response } from 'express';
import { aiKeysSchema } from '../constants';
import { aiKeysRepository } from '../repositories/aiKeys';

const LOCAL_ADDRESSES = ['127.0.0.1', '::1', '::ffff:127.0.0.1'];

// Prodavnica nema prijavu, pa podešavanja mogu da se menjaju samo sa istog računara.
const requireLocal = (req: Request, res: Response, next: NextFunction) => {
  if (!LOCAL_ADDRESSES.includes(req.socket.remoteAddress ?? '')) {
    res.status(403).json({ error: 'Podešavanja su dostupna samo na računaru sa serverom.' });
    return;
  }
  next();
};

// Vraća samo da li ključ postoji, nikada sam ključ.
const getStatus = (_req: Request, res: Response) => {
  const { openaiApiKey, hfToken } = aiKeysRepository.getKeys();
  res.json({ chatbot: Boolean(openaiApiKey), summaries: Boolean(hfToken) });
};

const saveKeys = (req: Request, res: Response) => {
  const { success, data } = aiKeysSchema.safeParse(req.body);
  if (!success) {
    res.status(400).json({ error: 'Ključ nije u ispravnom formatu.' });
    return;
  }
  aiKeysRepository.saveKeys(data);
  getStatus(req, res);
};

export const settingsController = { requireLocal, getStatus, saveKeys };
