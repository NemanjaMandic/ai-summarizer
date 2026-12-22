# TehnoKutak

Demo prodavnica tehnike sa dve AI funkcije:

- **Chatbot** odgovara na pitanja o proizvodima i pravilima prodavnice (OpenAI, `gpt-6-luna`).
- **Sumarizacija recenzija** izdvaja prednosti i mane proizvoda (LLaMA 3.1 8B Instruct preko Hugging Face).

Proizvodi, recenzije i sama prodavnica su izmišljeni.

## Pokretanje

Potrebni su [Bun](https://bun.sh) i MySQL.

1. Instaliraj pakete:

   ```bash
   bun install
   ```

2. Napravi `packages/server/.env` po uzoru na `packages/server/.env.example` i upiši vezu ka bazi.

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

## AI ključevi

Prodavnica radi i bez ključeva, a chatbot i sumarizacija tada javljaju da AI nije podešen.

Ključevi se unose na stranici **AI podešavanja** (http://localhost:5173/settings) i važe odmah, bez ponovnog pokretanja. Čuvaju se samo na serveru, u fajlu `packages/server/.ai-keys.json`, koji ne ide u git. Sajt ih nikada ne vraća u browser. Mogu da se upišu i u `.env`, ali ključ unet na sajtu ima prednost.

- OpenAI ključ (chatbot): https://platform.openai.com/api-keys
- Hugging Face token (sumarizacija), sa dozvolom „Inference Providers“: https://huggingface.co/settings/tokens

## Testovi

```bash
cd packages/server
bun run test
```

Testovi koriste lažne OpenAI, Hugging Face i Prisma klijente, pa ne traže ni ključeve ni bazu.

## Promena modela

Modeli se menjaju u `.env` fajlu, preko `OPENAI_CHAT_MODEL` i `HF_SUMMARY_MODEL`. Chatbot isključuje razmišljanje modela (`reasoning.effort: none`), pa izabrani OpenAI model mora to da podržava.
