# lib

## Purpose
The shared library directory containing all reusable code for the LLM Workshop application. This is the core of the application — components, services, stores, configuration, types, and utilities.

## Structure
```
lib/
├── components/     # Svelte UI components (chat, ui, prompt)
├── services/       # API communication (OpenAI server-side, chat client-side)
├── stores/         # Svelte stores (chat state, settings)
├── config/         # System prompt, prompt templates, constants
├── types/          # TypeScript type definitions
└── utils/          # Pure utility functions (markdown, tokens)
```

## Conventions
- Each subdirectory has its own README with detailed documentation
- Server-side code (services/openai.ts) must never be imported in `.svelte` files or `+page.ts`
- Client-side code must never import from `$env/static/private` or `$env/dynamic/private`
- All exports are named (no default exports)
- TypeScript strict mode is enforced

## Files Summary
See individual subdirectory READMEs for detailed file descriptions:
- [components/README.md](components/README.md) — UI components
- [services/README.md](services/README.md) — API services
- [stores/README.md](stores/README.md) — State management
- [config/README.md](config/README.md) — Configuration
- [types/README.md](types/README.md) — Type definitions
- [utils/README.md](utils/README.md) — Utility functions

## Tips & Key Notes
- The `$lib` alias resolves to this directory (`src/lib`) in SvelteKit
- Imports use `$lib/` prefix: e.g., `import { chatMessages } from '$lib/stores/chat'`
- The boundary between server and client code is critical — the OpenAI service is server-only, everything else is shared or client-only
