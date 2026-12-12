import { Hono } from "hono";
import { logger } from "hono/logger";
import { serve } from "@hono/node-server";
import { env, hasApiKey } from "./env.js";
import { chat, OpenRouterError } from "./openrouter.js";

const app = new Hono().basePath("/api");

app.use(logger());

app.get("/health", (c) =>
  c.json({
    ok: true,
    hasApiKey: hasApiKey(),
    models: { haiku: env.HAIKU_MODEL, jev: env.JEV_MODEL },
  }),
);

// Prueba de Haiku: una frase corta en inglés para confirmar clave, modelo y latencia.
app.post("/test/haiku", async (c) => {
  if (!hasApiKey()) return c.json({ ok: false, error: "Falta OPENROUTER_API_KEY en .env" }, 400);
  try {
    const r = await chat(env.HAIKU_MODEL, [
      { role: "system", content: "You are Sam, a friendly hotel receptionist. Reply in one short sentence." },
      { role: "user", content: "Hi, the air conditioning in my room isn't working." },
    ]);
    return c.json({ ok: true, model: r.model, ms: r.ms, text: r.text, usage: r.usage });
  } catch (e) {
    return c.json(errorBody(e), 502);
  }
});

// Prueba de Jev: por ahora una llamada de chat normal para ver qué devuelve por OpenRouter.
// Cuando tengamos el formato de las preguntas tipadas (noul / choice / score) se cambia aquí.
app.post("/test/jev", async (c) => {
  if (!hasApiKey()) return c.json({ ok: false, error: "Falta OPENROUTER_API_KEY en .env" }, 400);
  try {
    const r = await chat(env.JEV_MODEL, [
      {
        role: "user",
        content:
          'Text: "Hi good evening im doing great how its about you?"\nIs this text intelligible to a native English speaker? Answer yes or no.',
      },
    ]);
    return c.json({ ok: true, model: r.model, ms: r.ms, text: r.text, usage: r.usage, raw: r.raw });
  } catch (e) {
    return c.json(errorBody(e), 502);
  }
});

function errorBody(e: unknown) {
  if (e instanceof OpenRouterError) return { ok: false, error: e.message, status: e.status, raw: e.raw };
  return { ok: false, error: e instanceof Error ? e.message : String(e) };
}

serve({ fetch: app.fetch, port: env.SERVER_PORT }, (info) => {
  console.log(`Servidor local en http://localhost:${info.port}/api`);
  if (!hasApiKey()) console.warn("Aviso: falta OPENROUTER_API_KEY en .env (copia .env.example)");
});
