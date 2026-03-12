import { embed, embedMany, cosineSimilarity } from "ai";
import { openai } from "@ai-sdk/openai";

const model = openai.embedding("text-embedding-3-small");

// 1- Embed
const files = [
  "JWT token verification middleware",
  "React component for login form",
  "Database schema for products table",
  "Password hashing with bcrypt",
  "CSS grid layout tutorial",
  "OAuth2 callback handler",
  "Express error handling middleware",
  "Unit tests for cart service",
  "Redis session store configuration",
  "Webhook payload validation",
];

const { embeddings: docVecs } = await embedMany({ model, values: files }); 

const query = "how to handle user authentication";

// 2 - Retrieve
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
  const position = String(index + 1).padStart(2);
  const docName = result.doc.padEnd(40);
  const similarity = result.score.toFixed(4);
  console.log(`${position}.  ${docName} ${similarity}`);
});
