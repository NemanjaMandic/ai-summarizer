import Skeleton from 'react-loading-skeleton';
import { Link, useParams } from 'react-router';
import axios from 'axios';
import { ProductRating } from '@/components/products/ProductRating';
import { useProductApi } from '@/components/products/api/useProductsApi';
import { ReviewList } from '@/components/reviews/ReviewList';
import { formatPrice } from '@/lib/format';

export const ProductPage = () => {
  const productId = Number(useParams().id);
  const { data: product, isLoading, error } = useProductApi(productId);

  const isNotFound = axios.isAxiosError(error) && [400, 404].includes(error.response?.status ?? 0);

  return (
    <>
      <Link to="/" className="mb-6 inline-block text-sm text-blue-700 hover:underline">
        ← Svi proizvodi
      </Link>

      {isLoading && <Skeleton height={320} />}
      {error && (
        <p className="text-red-600">
          {isNotFound ? 'Ovaj proizvod ne postoji.' : 'Proizvod trenutno ne može da se učita.'}
        </p>
      )}

      {product && (
        <>
          <div className="mb-10 grid gap-8 md:grid-cols-2">
            <img
              src={`/products/${product.id}.svg`}
              alt=""
              className="aspect-[4/3] w-full rounded-xl bg-muted object-cover"
            />
            <div className="flex flex-col gap-4">
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <ProductRating {...product} />
              <p className="text-2xl font-bold">{formatPrice(product.price)}</p>
              <p className="leading-relaxed">{product.description}</p>
            </div>
          </div>

          <h2 className="mb-4 text-xl font-bold">Ocene i recenzije</h2>
          <ReviewList key={product.id} productId={product.id} />
        </>
      )}
    </>
  );
};
