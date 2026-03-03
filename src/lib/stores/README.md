# Stores

## Purpose
Svelte stores that manage all client-side application state. Since LLM Workshop is session-based with no database, these stores are the single source of truth for the application.

## Structure
```
stores/
├── chat.ts       # Chat messages, streaming state, token aggregation
└── settings.ts   # UI preferences (model, sidebar, system prompt visibility)
```

## Conventions
- All stores are created using Svelte's `writable()` or `derived()` functions
- Custom stores wrap `writable` with domain-specific methods (e.g., `chatMessages.addUserMessage()`)
- State is ephemeral — lost on page refresh (by design)
- Stores are imported directly in components that need them

## Files Summary

- **`chat.ts`** — Core chat state:
  - `chatMessages` — Custom store with methods: `addUserMessage()`, `addAssistantMessage()`, `appendToLastAssistant()`, `setLastAssistantUsage()`, `clear()`
  - `isStreaming` — Boolean flag indicating whether a response is being streamed
  - `streamError` — Error message from the last failed request (or null)
  - `totalTokens` — Derived store that aggregates token usage across all messages

- **`settings.ts`** — User preferences:
  - `selectedModel` — Currently selected OpenAI model (defaults to `gpt-5-mini`)
  - `showSystemPrompt` — Whether the system prompt viewer is expanded
  - `sidebarOpen` — Whether the sidebar is visible

## Tips & Key Notes
- The `chatMessages` store uses immutable update patterns (spreading arrays) to ensure Svelte reactivity
- `totalTokens` is a derived store — it recomputes automatically when messages change
- All state resets when the user clicks "New Chat" (calls `chatMessages.clear()`)
- The full message history is sent with each API request since the server is stateless
