import type { Review } from '../generated/prisma';
import type { ProductWithRating } from '../repositories/product';

// Pripremljeni odgovori za demo režim. Ovde se ne poziva nijedan AI model.
const TOPICS: [keywords: RegExp, answer: string][] = [
  [
    /garancij/i,
    'Garancija je **24 meseca** za sve uređaje, a **12 meseci** za dodatnu opremu (miš, tastatura, eksterna baterija).',
  ],
  [
    /dostav|isporuk/i,
    'Dostava traje **1–3 radna dana** i košta 490 RSD. Za porudžbine preko 10.000 RSD je besplatna.',
  ],
  [
    /vrat|povra|reklam/i,
    'Proizvod možete da vratite u roku od **14 dana** od isporuke, neoštećen i u originalnom pakovanju.',
  ],
  [/pla[cć]a|kartic/i, 'Plaćanje je moguće pouzećem, platnom karticom ili uplatom na račun.'],
];

const FALLBACK =
  'U demo režimu odgovaram samo na pripremljena pitanja: o proizvodima iz kataloga, garanciji, dostavi, vraćanju robe i plaćanju.';

const answer = (prompt: string, products: ProductWithRating[]): string => {
  const topic = TOPICS.find(([keywords]) => keywords.test(prompt));
  if (topic) return topic[1];

  const words = prompt.toLowerCase().match(/[\p{L}\d]{4,}/gu) ?? [];
  const matches = products
    .filter(({ name }) => words.some((word) => name.toLowerCase().includes(word)))
    .slice(0, 3);
  if (!matches.length) return FALLBACK;

  return matches
    .map(({ name, price, description }) => `- **${name}** (${price} RSD): ${description}`)
    .join('\n');
};

const toList = (reviews: Review[]) =>
  reviews
    .slice(0, 3)
    .map(({ content }) => `- ${content}`)
    .join('\n') || '- Nema izdvojenih komentara.';

const summarize = (reviews: Review[], averageRating: number | null): string => {
  const withText = reviews.filter(({ content }) => content);
  const rating = averageRating?.toFixed(1).replace('.', ',') ?? '-';

  return [
    `Prosečna ocena proizvoda je ${rating} od 5.`,
    `**Prednosti:**\n${toList(withText.filter((review) => review.rating >= 5))}`,
    `**Mane:**\n${toList(withText.filter((review) => review.rating <= 3))}`,
  ].join('\n\n');
};

export const demoService = { answer, summarize };
