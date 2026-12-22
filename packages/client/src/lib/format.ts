const priceFormat = new Intl.NumberFormat('sr-Latn-RS', { maximumFractionDigits: 0 });
const dateFormat = new Intl.DateTimeFormat('sr-Latn-RS');

export const formatPrice = (price: number) => `${priceFormat.format(price)} RSD`;

export const formatRating = (rating: number) => rating.toFixed(1).replace('.', ',');

export const formatDate = (date: string) => dateFormat.format(new Date(date));
