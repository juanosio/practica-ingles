# Habla local

App web que para practicar inglés escrito en conversaciones reales.
Usa **Jev** para medir en vivo y **Claude Haiku 5.5** para enseñar, los dos vía OpenRouter con una sola clave.

## Arrancar

```bash
npm install
cp .env.example .env   # y pon tu OPENROUTER_API_KEY
npm run dev
```

- Interfaz: http://localhost:5173
- Servidor local: http://localhost:8787/api

Abre **Diagnóstico** en la barra lateral para probar la conexión con Haiku y con Jev.

## Estructura

```
client/   React + TypeScript + Vite + Tailwind (la interfaz)
server/   Node + Hono (guarda la clave de API, habla con OpenRouter y, más adelante, con SQLite)
```

## Fases

- [x] 1. Base: Vite + Hono, `.env`, llamadas de prueba a Jev y Haiku
- [ ] 2. Chat del hotel con medidores en vivo
- [ ] 3. Corrección guiada
- [ ] 4. Memoria de errores (SQLite) y resumen de sesión
- [ ] 5. Repaso espaciado (FSRS) y exportación a Anki
- [ ] 6. Modo libre, 10 escenarios y tres niveles
