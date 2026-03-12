import { encodingForModel } from "js-tiktoken";

const enc = encodingForModel("gpt-4o");

const examples = [
  "Hello world",
  "calculateTotalPrice()",
  "xQzW7kL9mN",
  "const x = 42;",
  "// TODO: fix this later",
];

for (const text of examples) {
  const tokens = enc.encode(text);
  const tokenCount = tokens.length;
  console.log({ tokens, tokenCount })
  const decoded = tokens.map((t) => enc.decode([t]));
  console.log(`"${text}" → ${tokenCount} tokens: [${decoded.join(" | ")}]`);
}
