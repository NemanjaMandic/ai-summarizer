import { prisma } from '../repositories/prisma';
import { products } from './data';

const DAY = 24 * 60 * 60 * 1000;
const LATEST_REVIEW = Date.UTC(2026, 11, 15, 12);

const seed = async () => {
  const existing = await prisma.product.count();
  if (existing > 0 && !process.argv.includes('--reset')) {
    console.log(
      `Baza već sadrži proizvode (${existing}), ništa nije promenjeno. ` +
        'Za brisanje svih proizvoda i ponovni unos pokreni: bun run db:seed --reset',
    );
    return;
  }

  // Recenzije i sumarizacije se brišu zajedno sa proizvodima (onDelete: Cascade).
  await prisma.product.deleteMany();

  for (const { reviews, ...product } of products) {
    await prisma.product.create({
      data: {
        ...product,
        reviews: {
          create: reviews.map(([author, rating, content], index) => ({
            author,
            rating,
            content,
            createdAt: new Date(LATEST_REVIEW - (index * 6 + product.id) * DAY),
          })),
        },
      },
    });
  }

  console.log(`Uneto proizvoda: ${products.length}`);
};

try {
  await seed();
} finally {
  await prisma.$disconnect();
}
