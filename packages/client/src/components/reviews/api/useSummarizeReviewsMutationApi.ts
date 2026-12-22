import { type UseMutationOptions, useMutation } from '@tanstack/react-query';
import axios from 'axios';

type SummarizeReviewsResponse = {
  summary: string;
  simulated: boolean;
};

export const useSummarizeReviewsMutationApi = (
  productId: number,
  options?: Omit<UseMutationOptions<SummarizeReviewsResponse, Error, void>, 'mutationFn'>,
) => {
  return useMutation({
    mutationFn: async () =>
      (await axios.post<SummarizeReviewsResponse>(`/api/products/${productId}/reviews/summarize`))
        .data,
    ...options,
  });
};
