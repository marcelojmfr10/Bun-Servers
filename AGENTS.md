# AGENTS.md — 01-websockets-bases

Servidor WebSocket mínimo con Bun.

## Stack

- Bun
- TypeScript

## Comandos

Gestor de paquetes: `bun`.

| Comando | Ejecuta |
|---|---|
| `bun run start` | `bun src/index.ts` |
| `bun run dev` | `bun --hot src/index.ts` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/index.ts` | Servidor completo |

## Arquitectura

- `Bun.serve` con handlers `open`/`message`/`close`.

## Convenciones

- Sin dependencias; usar APIs nativas de Bun.

Más detalle en [README.md](./README.md).
