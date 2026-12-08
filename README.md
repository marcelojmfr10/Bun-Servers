# 01-websockets-bases

Servidor WebSocket mínimo con Bun.

## Stack

- Bun
- TypeScript

## Arquitectura

- `Bun.serve` con handlers `open`/`message`/`close`.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/index.ts` | Servidor completo |

## Puesta en marcha

```bash
bun install
bun run dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `bun run start` | `bun src/index.ts` |
| `bun run dev` | `bun --hot src/index.ts` |
