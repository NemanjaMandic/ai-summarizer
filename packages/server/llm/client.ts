import { InferenceClient } from '@huggingface/inference';
import OpenAI from 'openai';
import { aiKeysRepository } from '../repositories/aiKeys';
import { AiNotConfiguredError } from '../utils/aiError';

export const CHAT_MODEL = process.env.OPENAI_CHAT_MODEL || 'gpt-6-luna';
export const SUMMARY_MODEL = process.env.HF_SUMMARY_MODEL || 'meta-llama/Llama-3.1-8B-Instruct';

// Ključevi mogu da se unesu dok server radi, pa se klijent pravi pri svakom pozivu.
const createOpenAiClient = () => {
  const { openaiApiKey } = aiKeysRepository.getKeys();
  if (!openaiApiKey) throw new AiNotConfiguredError();
  return new OpenAI({ apiKey: openaiApiKey });
};

const createInferenceClient = () => {
  const { hfToken } = aiKeysRepository.getKeys();
  if (!hfToken) throw new AiNotConfiguredError();
  return new InferenceClient(hfToken);
};

type GenerateTextOptions = {
  model?: string;
  prompt: string;
  temperature?: number;
  maxTokens?: number;
  instructions?: string;
  previousResponseId?: string | null;
};

type ChatResponse = {
  id: string;
  text: string;
};

type SummarizeOptions = {
  instructions: string;
  reviews: string;
  temperature?: number;
  maxTokens?: number;
};

// Newer models reason before answering, which would use up max_output_tokens, and they accept
// temperature only when reasoning is off. The GPT-4 family has no reasoning option.
const getReasoningOptions = (model: string) =>
  model.startsWith('gpt-4') ? {} : { reasoning: { effort: 'none' as const } };

const generateText = async ({
  model = CHAT_MODEL,
  prompt,
  temperature = 0.2,
  maxTokens = 300,
  instructions,
  previousResponseId,
}: GenerateTextOptions): Promise<ChatResponse> => {
  const response = await createOpenAiClient().responses.create({
    model,
    input: prompt,
    instructions,
    previous_response_id: previousResponseId,
    max_output_tokens: maxTokens,
    temperature,
    ...getReasoningOptions(model),
  });

  return {
    id: response.id,
    text: response.output_text,
  };
};

const summarizeReviews = async ({
  instructions,
  reviews,
  temperature = 0.2,
  maxTokens = 500,
}: SummarizeOptions): Promise<string> => {
  const chatCompletion = await createInferenceClient().chatCompletion({
    model: SUMMARY_MODEL,
    messages: [
      { role: 'system', content: instructions },
      { role: 'user', content: reviews },
    ],
    temperature,
    max_tokens: maxTokens,
  });

  return chatCompletion.choices[0]?.message.content?.trim() || '';
};

export const llmClient = {
  generateText,
  summarizeReviews,
};
