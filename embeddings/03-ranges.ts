import { embedMany, cosineSimilarity } from "ai";
import { openai } from "@ai-sdk/openai";

const model = openai.embedding("text-embedding-3-small");

const pairs = [
  { label: "Abbreviation", a: "authentication middleware", b: "auth middleware", },
  { label: "Same domain", a: "handle user login", b: "JWT token verification", },
  { label: "Cross-framework", a: "React component", b: "Angular component", },
  { label: "Synonyms", a: "fix the bug", b: "resolve the issue", },
  { label: "Unrelated", a: "sort an array", b: "deploy to production", },
  { label: "Completely diff", a: "CSS grid layout", b: "password hashing", },
];

for (const { a, b, label } of pairs) {
  const { embeddings } = await embedMany({ model, values: [a, b] });
  const score = cosineSimilarity(embeddings[0], embeddings[1]);
  console.log(`${label.padEnd(18)} ${score.toFixed(4)}`);
}
