import { embed, embedMany, cosineSimilarity } from "ai";
import { openai } from "@ai-sdk/openai";

const model = openai.embedding("text-embedding-3-small");

// 1- Embed
// Same domain vocabulary, different actual topic
const files = [
  "User authentication with JWT tokens",
  "HTTP Basic Auth headers for image CDN encoding pipeline",
  "Base64 encoding utility with auth token refresh",
  "Login page React component",
];

const { embeddings: docVecs } = await embedMany({ model, values: files });

// 2- Retrieve
const query = "fix the login authentication bug";
const { embedding: queryVec } = await embed({ model, value: query });

// Score each document against the query
const scoredDocs = files.map((doc, i) => ({
  doc,
  score: cosineSimilarity(queryVec, docVecs[i]),
}));

// Rank documents by relevance score
const ranked = scoredDocs.sort((a, b) => b.score - a.score);

console.log(`query: "${query}"\n`);
ranked.forEach((result, index) => {
  const isFalsePositive = result.doc.includes("CDN") || result.doc.includes("Base64");
  const warning = isFalsePositive ? "  ==> false positive" : "";
  const position = index + 1;
  const similarity = result.score.toFixed(4);
  console.log(`${position}.  ${similarity}  ${result.doc}${warning}`);
});
