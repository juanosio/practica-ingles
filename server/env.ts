import { z } from "zod";

// Carga .env si existe (Node 20.12+). Si no existe, seguimos con las variables del sistema.
try {
  process.loadEnvFile(".env");
} catch {
  // sin .env: la app arranca igual y el panel de diagnóstico avisa que falta la clave
}

const schema = z.object({
  OPENROUTER_API_KEY: z.string().default(""),
  HAIKU_MODEL: z.string().default("anthropic/claude-haiku-5.5"),
  JEV_MODEL: z.string().default("typesafe/jev-1.14"),
  SERVER_PORT: z.coerce.number().default(8787),
});

export const env = schema.parse(process.env);

export const hasApiKey = () =>
  env.OPENROUTER_API_KEY.length > 0 && !env.OPENROUTER_API_KEY.includes("...");
