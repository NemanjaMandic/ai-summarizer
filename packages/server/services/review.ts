import { llmClient } from '../llm/client';
import template from '../llm/prompts/summarize-reviews.txt';
import { reviewRepository } from '../repositories/review';

const summarizeReviews = async (productId: number): Promise<string> => {
  const existingSummary = await reviewRepository.getReviewSummary(productId);

  if (existingSummary) {
    return existingSummary;
  }

  //get last 10 reviews for the product
  const reviews = await reviewRepository.getReviews(productId, 10);
  const reviewContents = reviews
    .map((review) => review.content)
    .filter(Boolean)
    .join('\n\n');

  const { averageRating, reviewCount } = await reviewRepository.getRatingStats(productId);
  const instructions = template
    .replace('{{averageRating}}', averageRating?.toFixed(1) ?? 'unknown')
    .replace('{{reviewCount}}', String(reviewCount));

  const summary = await llmClient.summarizeReviews({
    instructions,
    reviews: reviewContents,
    temperature: 0.2,
    maxTokens: 500,
  });

  // An empty answer must not be cached for 7 days.
  if (!summary) {
    throw new Error('The model returned an empty summary');
  }

  await reviewRepository.storeReviewSummary(productId, summary);
  return summary;
};
export const reviewService = {
  summarizeReviews,
};
