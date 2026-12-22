import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  averageRating: number | null;
  reviewCount: number;
};

export const useProductsApi = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => (await axios.get<Product[]>('/api/products')).data,
  });
};

export const useProductApi = (productId: number) => {
  return useQuery({
    queryKey: ['products', productId],
    queryFn: async () => (await axios.get<Product>(`/api/products/${productId}`)).data,
  });
};
