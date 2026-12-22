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

// local: besplatan LLaMA model na istom računaru (Ollama)
// api: OpenAI za chatbot i Hugging Face za sumarizaciju, naplaćuje se
// demo: unapred pripremljeni odgovori, bez AI modela
export const AI_MODES = ['local', 'api', 'demo'] as const;

const aiKeySchema = z
  .string()
  .trim()
  .max(500)
  .regex(/^[\x21-\x7e]+$/)
  .optional();

export const aiSettingsSchema = z.object({
  mode: z.enum(AI_MODES).optional(),
  openaiApiKey: aiKeySchema,
  hfToken: aiKeySchema,
});
