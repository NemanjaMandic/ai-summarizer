import type { Request, Response } from 'express';
import z from 'zod';
import { chatSchema } from '../constants';
import { chatService } from '../services/chat';
import { sendAiError } from '../utils/aiError';

const sendMessage = async (req: Request, res: Response) => {
  const parseResult = chatSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json(z.treeifyError(parseResult.error));
  }

  try {
    const { prompt, conversationId } = parseResult.data;
    const { message, simulated } = await chatService.sendMessage(prompt, conversationId);
    return res.status(200).json({ message, simulated });
  } catch (error) {
    return sendAiError(res, error);
  }
};

export const chatController = {
  sendMessage,
};
