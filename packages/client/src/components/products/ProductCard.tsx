import { Link } from 'react-router';
import { formatPrice } from '@/lib/format';
import { ProductRating } from './ProductRating';
import type { Product } from './api/useProductsApi';

type ProductCardProps = { product: Product };

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/products/${product.id}`}
      className="flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md"
    >
      <img
        src={`/products/${product.id}.svg`}
        alt=""
        className="aspect-[4/3] w-full bg-muted object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="font-semibold">{product.name}</h2>
        <ProductRating {...product} />
        <p className="mt-auto pt-2 text-lg font-bold">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
};
