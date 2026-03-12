import { embed } from "ai";
import { openai } from "@ai-sdk/openai";

const model = openai.embedding("text-embedding-3-small");

const { embedding } = await embed({ model, value: "authentication" });

const first10 = embedding.map((v) => v.toFixed(4)).join(", ");
console.log(`dimensions : ${embedding.length}`);
console.log(`first 10   : [${first10}]`);