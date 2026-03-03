# Services

## Purpose
Service modules that handle external API communication and client-side data fetching for the LLM Workshop.

## Structure
```
services/
├── openai.ts       # Server-side OpenAI Responses API wrapper
└── chat-client.ts  # Client-side streaming message sender
```

## Conventions
- Server-side services (used in `+server.ts` files) handle API keys and external API calls
- Client-side services handle browser fetch requests and store updates
- All OpenAI interactions MUST use streaming (`stream: true`)
- Error handling follows the categorized error map pattern (never expose raw errors)

## Files Summary

- **`openai.ts`** — Server-side only. Creates a streaming `ReadableStream` that proxies OpenAI Responses API events as SSE (Server-Sent Events). Handles error mapping, system prompt injection, and token usage extraction. Uses the `ResponseStream` API from the OpenAI Node.js SDK.

- **`chat-client.ts`** — Client-side only. Manages the full lifecycle of sending a chat message: adds user message to store, initiates assistant message, fetches from `/api/chat`, parses SSE events, updates the assistant message with deltas, and records token usage. Shared between `ChatWindow` (user input) and `+page.svelte` (template selection).

## Tips & Key Notes
- `openai.ts` uses a singleton `OpenAI` client instance for connection reuse
- The `OPENAI_API_KEY` is passed as a parameter to `createChatStream()` — it is never imported directly in the service (the API route handles env access)
- `chat-client.ts` uses `get()` from `svelte/store` to read the current message list synchronously when building the request payload
- SSE parsing in `chat-client.ts` handles partial chunks via a line buffer
