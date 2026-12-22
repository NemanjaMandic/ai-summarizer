import axios from 'axios';

// Vraća poruku koju je poslao server (npr. za status 429), a u suprotnom opštu poruku.
export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  const message = axios.isAxiosError(error) ? error.response?.data?.error : undefined;
  return typeof message === 'string' ? message : fallback;
};
