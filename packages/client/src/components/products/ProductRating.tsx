import { StarRating } from '@/components/reviews/StarRating';
import { formatRating } from '@/lib/format';
import type { Product } from './api/useProductsApi';

type ProductRatingProps = Pick<Product, 'averageRating' | 'reviewCount'>;

export const ProductRating = ({ averageRating, reviewCount }: ProductRatingProps) => {
  if (averageRating === null) {
    return <p className="text-sm text-muted-foreground">Još nema ocena</p>;
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <StarRating value={Math.round(averageRating)} />
      <span className="font-medium">{formatRating(averageRating)}</span>
      <span className="text-muted-foreground">({reviewCount})</span>
    </div>
  );
};
