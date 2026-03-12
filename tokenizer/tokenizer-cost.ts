import { encodingForModel } from "js-tiktoken";

const enc = encodingForModel("gpt-4o");

const examples = [
  { label: "Clean name", text: "getUserProfile" },
  { label: "Abbreviated", text: "gtUsrPrfl" },
  { label: "Random string", text: "a7xQ9mZ2kL" },
  { label: "Comment", text: "// This function gets the user profile from the database and returns it" },
  { label: "No comment", text: "function getUserProfile(id: string): Promise<User>" },
];

for (const { label, text } of examples) {
  const count = enc.encode(text).length;
  console.log(`${label.padEnd(14)} ${count} tokens  "${text}"`);
}
