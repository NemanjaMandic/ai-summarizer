import Skeleton from 'react-loading-skeleton';
import { ProductCard } from '@/components/products/ProductCard';
import { useProductsApi } from '@/components/products/api/useProductsApi';

export const CatalogPage = () => {
  const { data: products, isLoading, isError } = useProductsApi();

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Svi proizvodi</h1>

      {isError && <p className="text-red-600">Proizvodi trenutno ne mogu da se učitaju.</p>}
      {products?.length === 0 && <p>Prodavnica još nema proizvoda.</p>}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading && [1, 2, 3, 4, 5, 6].map((n) => <Skeleton key={n} height={320} />)}
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
};
