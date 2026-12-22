# TehnoKutak

Demo prodavnica tehnike sa dve AI funkcije:

- **Chatbot** odgovara na pitanja o proizvodima i pravilima prodavnice.
- **Sumarizacija recenzija** izdvaja prednosti i mane proizvoda.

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

## Odakle stižu AI odgovori

Režim se bira na stranici **AI podešavanja** (http://localhost:5173/settings) i važi odmah.

| Režim                        | Chatbot               | Sumarizacija          | Cena                 |
| ---------------------------- | --------------------- | --------------------- | -------------------- |
| Lokalni model (podrazumevan) | LLaMA 3.1 8B          | LLaMA 3.1 8B          | besplatno            |
| OpenAI i Hugging Face        | `gpt-6-luna`          | LLaMA 3.1 8B Instruct | plaća se po upotrebi |
| Demo režim                   | pripremljeni odgovori | izdvojeni komentari   | besplatno            |

### Lokalni model

1. Instaliraj [Ollama](https://ollama.com/download).
2. Preuzmi model, oko 5 GB:

   ```bash
   ollama pull llama3.1:8b
   ```

Potrebno je bar 8 GB slobodne memorije. Bez grafičke kartice prvi odgovor može da traje i pola minuta.

### OpenAI i Hugging Face

Potrebni su ključevi i kredit na oba naloga:

- OpenAI ključ: https://platform.openai.com/api-keys
- Hugging Face token, sa dozvolom „Inference Providers“: https://huggingface.co/settings/tokens

Ključevi uneti na sajtu čuvaju se samo na serveru, u fajlu `packages/server/.ai-settings.json`, koji ne ide u git. Sajt ih nikada ne vraća u browser. Mogu da se upišu i u `.env`, ali ključ unet na sajtu ima prednost.

### Demo režim

Ne poziva nijedan AI model. Svaki odgovor i sažetak je na sajtu označen kao simuliran.

## Testovi

```bash
cd packages/server
bun run test
```

Testovi koriste lažne OpenAI, Ollama, Hugging Face i Prisma klijente, pa ne traže ni ključeve, ni model, ni bazu.

## Promena modela

Modeli se menjaju u `.env` fajlu, preko `LOCAL_MODEL`, `OPENAI_CHAT_MODEL` i `HF_SUMMARY_MODEL`. Chatbot isključuje razmišljanje modela (`reasoning.effort: none`), pa izabrani OpenAI model mora to da podržava.
