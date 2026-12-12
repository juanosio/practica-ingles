import { env } from "./env.js";

const BASE_URL = "https://openrouter.ai/api/v1";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export type ChatResult = {
  model: string;
  text: string;
  ms: number;
  usage?: { prompt_tokens?: number; completion_tokens?: number };
  raw: unknown;
};

/** Una llamada simple (sin streaming) a OpenRouter con su API compatible con OpenAI. */
export async function chat(
  model: string,
  messages: ChatMessage[],
  opts: { maxTokens?: number; signal?: AbortSignal } = {},
): Promise<ChatResult> {
  const started = performance.now();
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    signal: opts.signal,
    headers: {
      Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "X-Title": "Habla local",
    },
    body: JSON.stringify({ model, messages, max_tokens: opts.maxTokens ?? 300 }),
  });

  const raw = (await res.json().catch(() => null)) as any;
  const ms = Math.round(performance.now() - started);

  if (!res.ok) {
    const msg = raw?.error?.message ?? `HTTP ${res.status}`;
    throw new OpenRouterError(msg, res.status, raw);
  }

  return {
    model: raw?.model ?? model,
    text: raw?.choices?.[0]?.message?.content ?? "",
    ms,
    usage: raw?.usage,
    raw,
  };
}

export class OpenRouterError extends Error {
  constructor(
    message: string,
    public status: number,
    public raw: unknown,
  ) {
    super(message);
  }
}
