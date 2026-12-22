import { HiSparkles } from 'react-icons/hi2';
import ReactMarkdown from 'react-markdown';
import { useQueryClient } from '@tanstack/react-query';
import { SimulatedLabel } from '@/components/SimulatedLabel';
import { Button } from '@/components/ui/button';
import { getApiErrorMessage } from '@/lib/apiError';
import { formatDate } from '@/lib/format';
import { RenderSkeleton } from '../RenderSkeleton';
import { ReviewSkeleton } from '../ReviewSkeleton/ReviewSkeleton';
import { StarRating } from '../StarRating';
import { useReviewsApi } from '../api/useReviewsApi';
import { useSummarizeReviewsMutationApi } from '../api/useSummarizeReviewsMutationApi';

type ReviewListProps = { productId: number };

export const ReviewList = ({ productId }: ReviewListProps) => {
  const queryClient = useQueryClient();

  const { data: reviewData, isLoading, isError: isGetReviewsError } = useReviewsApi(productId);

  const {
    mutate,
    data: result,
    isPending,
    error: summarizeError,
  } = useSummarizeReviewsMutationApi(productId, {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reviews', productId] }),
  });

  if (isLoading) {
    return <RenderSkeleton />;
  }

  if (isGetReviewsError) {
    return <div className="text-red-600">Recenzije trenutno ne mogu da se učitaju.</div>;
  }

  if (!reviewData?.reviews.length) {
    return <div>Ovaj proizvod još nema recenzija.</div>;
  }

  // Simuliran sažetak se ne čuva na serveru, pa se uzima iz odgovora na zahtev.
  const summary = reviewData.summary ?? result?.summary;
  const isSimulated = !reviewData.summary && result?.simulated;

  return (
    <div>
      <div className="mb-6">
        {summary ? (
          <div className="rounded-xl bg-blue-50 p-5">
            <h3 className="mb-2 flex items-center gap-2 font-semibold">
              <HiSparkles className="text-blue-600" /> AI sažetak recenzija
              {isSimulated && <SimulatedLabel>Simuliran sažetak</SimulatedLabel>}
            </h3>
            <div className="markdown">
              <ReactMarkdown>{summary}</ReactMarkdown>
            </div>
          </div>
        ) : (
          <Button disabled={isPending} onClick={() => mutate()} className="cursor-pointer">
            <HiSparkles /> Sumiraj recenzije
          </Button>
        )}
        {isPending && (
          <div className="w-full py-3">
            <ReviewSkeleton />
          </div>
        )}
        {summarizeError && (
          <div className="mt-2 text-red-600">
            {getApiErrorMessage(summarizeError, 'Sažetak nije napravljen. Pokušajte ponovo.')}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {reviewData.reviews.map((review) => (
          <div key={review.id} className="rounded-xl border p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <div className="font-semibold">{review.author}</div>
              <div className="text-sm text-gray-500">{formatDate(review.createdAt)}</div>
            </div>
            <div className="mt-2">
              <StarRating value={review.rating} />
            </div>
            <div className="pt-2">{review.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
