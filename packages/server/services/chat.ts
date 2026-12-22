import { readFileSync } from 'fs';
import path from 'path';
import { llmClient } from '../llm/client';
import template from '../llm/prompts/chat.txt';
import { aiSettingsRepository } from '../repositories/aiSettings';
import { conversationRepository } from '../repositories/conversation';
import { type ProductWithRating, productRepository } from '../repositories/product';
import { demoService } from './demo';

const storeInfo = readFileSync(
  path.join(__dirname, '..', 'llm', 'prompts', 'StoreInstructions.md'),
  'utf-8',
);

const instructions = template.replace('{{storeBot}}', () => storeInfo);

type ChatResponse = {
  message: string;
  simulated: boolean;
};

const formatProduct = ({
  name,
  price,
  description,
  averageRating,
  reviewCount,
}: ProductWithRating) => {
  const rating =
    averageRating === null
      ? 'no ratings yet'
      : `rated ${averageRating.toFixed(1)}/5 by ${reviewCount} customers`;
  return `- **${name}**: ${price} RSD, ${rating}. ${description ?? ''}`.trim();
};

const sendMessage = async (prompt: string, conversationId: string): Promise<ChatResponse> => {
  const products = await productRepository.getProducts();

  if (aiSettingsRepository.getSettings().mode === 'demo') {
    return { message: demoService.answer(prompt, products), simulated: true };
  }

  const response = await llmClient.generateText({
    instructions: instructions.replace('{{products}}', () =>
      products.map(formatProduct).join('\n'),
    ),
    prompt,
    temperature: 0.2,
    maxTokens: 300,
    previousResponseId: conversationRepository.getLastResponseId(conversationId),
  });

  conversationRepository.setLastResponseId(conversationId, response.id);

  return {
    message: response.text,
    simulated: false,
  };
};

export const chatService = {
  sendMessage,
};
