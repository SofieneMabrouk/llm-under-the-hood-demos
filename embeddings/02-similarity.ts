import { embedMany, cosineSimilarity } from "ai";
import { openai } from "@ai-sdk/openai";

const model = openai.embedding("text-embedding-3-small");

const { embeddings } = await embedMany({
  model,
  values: [
    "The function validates user input",
    "The method checks input from the user",  // same meaning, different words
    "The database migration adds an index ",   // different topic
  ],
});


const abScore = cosineSimilarity(embeddings[0], embeddings[1]);
const acScore = cosineSimilarity(embeddings[0], embeddings[2]);

console.log('A  "The function validates user input"');
console.log('B  "The method checks input from the user"');
console.log('C  "The database migration adds an index"\n');
console.log(`A vs B  ${abScore.toFixed(4)}  (same meaning)`);
console.log(`A vs C  ${acScore.toFixed(4)}  (different topic)`);
