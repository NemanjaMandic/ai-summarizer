import z from 'zod';

export const PORT = process.env.PORT || 1389;

export const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt is required')
    .max(1000, 'Prompt is too long (max 1000 characters)'),
  conversationId: z.uuid(),
});

const aiKeySchema = z
  .string()
  .trim()
  .max(500)
  .regex(/^[\x21-\x7e]+$/)
  .optional();

export const aiKeysSchema = z.object({
  openaiApiKey: aiKeySchema,
  hfToken: aiKeySchema,
});
