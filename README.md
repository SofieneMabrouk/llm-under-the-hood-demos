# LLM Under the Hood — Live Coding Demos

Live coding demos for the **"Under the Hood: How LLMs Actually Work"** knowledge sharing session.

## Setup

```bash
pnpm install
cp .env.example .env   # add your OpenAI API key
```

### Running a demo

```bash
pnpm ex <path-to-file>
# e.g.
pnpm ex tokenizer/tokenizer-basics.ts
```

> `pnpm ex` runs `tsx watch --env-file=.env --clear-screen` — it watches for file changes and reruns automatically.

---

## Demos

### `tokenizer/` — Tokenization

| File | What it shows |
|------|---------------|
| `tokenizer-basics.ts` | How text is split into tokens; encodes several strings and decodes each token |
| `tokenizer-cost.ts` | Why clean naming matters: clean vs abbreviated vs random identifiers, and their token counts |
| `tokenizer-window.ts` | Context window perspective: how many tokens a React hook and a CLAUDE.md consume out of a 200K window |

No API key needed — uses `js-tiktoken` locally.

---

### `embeddings/` — Vector Embeddings

| File | What it shows |
|------|---------------|
| `01-vectors.ts` | Embed a single word and inspect the raw vector dimensions |
| `02-similarity.ts` | Cosine similarity between paraphrases vs unrelated sentences — same meaning scores high |
| `03-ranges.ts` | Similarity scores across a spectrum: abbreviations, synonyms, same-domain pairs, unrelated topics |

Requires `OPENAI_API_KEY`.

---

### `semantic-search/` — Retrieval & RAG

| File | What it shows |
|------|---------------|
| `01-search.ts` | Basic semantic search: embed a file list, embed a query, rank by cosine similarity |
| `02-rag-failure.ts` | RAG false positives: shared vocabulary ("auth", "Base64") pulls in wrong documents |

Requires `OPENAI_API_KEY`.

---

## Dependencies

| Package | Purpose |
|---------|---------|
| `ai` (Vercel AI SDK) | `embed`, `embedMany`, `cosineSimilarity` |
| `@ai-sdk/openai` | OpenAI provider for Vercel AI SDK |
| `js-tiktoken` | Local tokenizer (no API key) |
| `tsx` | Run TypeScript files directly |
