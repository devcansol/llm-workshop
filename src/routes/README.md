# Routes

## Purpose
SvelteKit file-based routing. Contains the application's pages and API endpoints.

## Structure
```
routes/
├── +layout.svelte    # App shell: global CSS, highlight.js theme, full-screen container
├── +page.svelte      # Main (and only) page: sidebar + chat window composition
└── api/
    └── chat/
        └── +server.ts  # POST endpoint: validates requests, streams OpenAI responses
```

## Conventions
- This is a single-page application — `+page.svelte` is the only page route
- API endpoints live under `api/` and use `+server.ts` convention
- Server endpoints (`+server.ts`) are the only files that access environment variables
- Layout files handle global concerns (CSS imports, page chrome)

## Files Summary

- **`+layout.svelte`** — Root layout: imports global CSS (`app.css`) and the highlight.js dark theme. Sets up full-screen container.

- **`+page.svelte`** — Main page: composes the `Sidebar` and `ChatWindow` components. Handles sidebar toggle and prompt template selection (routes template clicks to the shared `sendChatMessage()` function).

- **`api/chat/+server.ts`** — The sole API endpoint. Accepts POST requests with a messages array, validates the request (structure, length limits, role constraints), builds the system prompt, and returns a streaming SSE response via the OpenAI service layer.

## Tips & Key Notes
- The `+page.svelte` file is deliberately thin — it composes components and delegates logic to stores and services
- The API endpoint validates requests strictly: no system role messages from the client, length limits enforced, empty content rejected
- API errors return JSON for non-streaming failures and SSE error events for streaming failures
- Adding new pages would require adding new route directories (currently not needed — it's a single-page chat app)
