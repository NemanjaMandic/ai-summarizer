# TehnoKutak

Demo prodavnica tehnike sa dve AI funkcije:

- **Chatbot** odgovara na pitanja o proizvodima i pravilima prodavnice (OpenAI, `gpt-4o-mini`).
- **Sumarizacija recenzija** izdvaja prednosti i mane proizvoda (LLaMA 3.1 8B Instruct preko Hugging Face).

Proizvodi, recenzije i sama prodavnica su izmišljeni.

## Pokretanje

Potrebni su [Bun](https://bun.sh) i MySQL.

1. Instaliraj pakete:

   ```bash
   bun install
   ```

2. Napravi `packages/server/.env` po uzoru na `packages/server/.env.example` i upiši vezu ka bazi i ključeve. Bez ključeva prodavnica radi, ali chatbot i sumarizacija vraćaju grešku.

3. Pripremi bazu:

   ```bash
   cd packages/server
   bun run db:generate
   bun run db:migrate
   bun run db:seed
   ```

   Ako u bazi već ima proizvoda, `db:seed` ne menja ništa. `bun run db:seed --reset` briše **sve** proizvode, recenzije i sažetke, pa unosi demo podatke.

4. Iz glavnog foldera pokreni klijent i server:

   ```bash
   bun run dev
   ```

   Prodavnica je na http://localhost:5173, a server na http://localhost:1389.

## Testovi

```bash
cd packages/server
bun run test
```

Testovi koriste lažne OpenAI, Hugging Face i Prisma klijente, pa ne traže ni ključeve ni bazu.

## Promena modela

Modeli se menjaju u `.env` fajlu, preko `OPENAI_CHAT_MODEL` i `HF_SUMMARY_MODEL`.
