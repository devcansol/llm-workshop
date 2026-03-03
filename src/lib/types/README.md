# Types

## Purpose
TypeScript type definitions shared across the LLM Workshop application. These types ensure type safety between client-side components, stores, and the server-side API.

## Structure
```
types/
├── chat.ts   # Chat message, token usage, and streaming event types
└── api.ts    # API request/response types and validation constants
```

## Conventions
- All types are defined as `interface` or `type` exports
- Types used on both client and server sides live here (not co-located in components)
- Validation constants (e.g., `MAX_MESSAGES`) are co-located with the types they constrain
- Use descriptive names that match the domain concept

## Files Summary

- **`chat.ts`** — Core chat domain types:
  - `ChatMessage` — A single message with role, content, optional token usage, and timestamp
  - `TokenUsage` — Input/output/total token counts
  - `ChatSession` — Container for a list of messages (used for session identification)
  - `StreamEvent` — Union type for all SSE event types: `StreamDeltaEvent`, `StreamUsageEvent`, `StreamErrorEvent`, `StreamDoneEvent`

- **`api.ts`** — API contract types:
  - `ChatRequest` — Shape of the POST `/api/chat` request body (messages array + optional model)
  - `ChatErrorResponse` — Shape of error responses
  - `MAX_MESSAGES` — Maximum number of messages per request (100)
  - `MAX_MESSAGE_LENGTH` — Maximum characters per message (50,000)

## Tips & Key Notes
- `ChatMessage.tokenUsage` is optional because it's only set on assistant messages after the response completes
- `StreamEvent` is a discriminated union on the `type` field — use `event.type` to narrow
- The API validation constants are imported in the server endpoint for request validation
