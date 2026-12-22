import { InferenceClient } from '@huggingface/inference';
import OpenAI from 'openai';

export const CHAT_MODEL = process.env.OPENAI_CHAT_MODEL || 'gpt-4o-mini';
export const SUMMARY_MODEL = process.env.HF_SUMMARY_MODEL || 'meta-llama/Llama-3.1-8B-Instruct';

// The SDK throws at startup without a key. With a placeholder the store still works and only
// the AI requests fail.
export const openAiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'missing-key',
});

const inferenceClient = new InferenceClient(process.env.HF_TOKEN);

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

// Models newer than the GPT-4 family reason before answering, which would use up
// max_output_tokens, so reasoning is turned off for them and temperature is not sent.
const getSamplingOptions = (model: string, temperature: number) =>
  model.startsWith('gpt-4') ? { temperature } : { reasoning: { effort: 'none' as const } };

const generateText = async ({
  model = CHAT_MODEL,
  prompt,
  temperature = 0.2,
  maxTokens = 300,
  instructions,
  previousResponseId,
}: GenerateTextOptions): Promise<ChatResponse> => {
  const response = await openAiClient.responses.create({
    model,
    input: prompt,
    instructions,
    previous_response_id: previousResponseId,
    max_output_tokens: maxTokens,
    ...getSamplingOptions(model, temperature),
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
  const chatCompletion = await inferenceClient.chatCompletion({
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
