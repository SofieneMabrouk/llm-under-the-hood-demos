import { encodingForModel } from "js-tiktoken";

const enc = encodingForModel("gpt-4o");

const hook = `
import { useState, useEffect } from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

export function useUser(userId: string) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  return { user, loading };
}
`.trim();

const claudeMd = `You are a senior developer. Follow these conventions:
- Use TypeScript strict mode
- Prefer functional components
- Use Tailwind CSS for styling
- Follow the repository structure in docs/architecture.md
- All API responses must include error handling
- Use Zod for runtime validation`;

const hookTokens = enc.encode(hook).length;
const hookLines = hook.split("\n").length;
const hookPercent = ((hookTokens / 200_000) * 100).toFixed(3);

const claudeMdTokens = enc.encode(claudeMd).length;
const claudeMdLines = claudeMd.split("\n").length;
const claudeMdPercent = ((claudeMdTokens / 200_000) * 100).toFixed(3);

console.log(`React hook    ${hookLines} lines → ${hookTokens} tokens (${hookPercent}% of 200K window)`);
console.log(`CLAUDE.md     ${claudeMdLines} lines → ${claudeMdTokens} tokens — (${claudeMdPercent}% of 200K window)`);
