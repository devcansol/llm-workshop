# Config

## Purpose
Application configuration including the system prompt, prompt templates, and constants. These files define the LLM's teaching behavior and the application's default settings.

## Structure
```
config/
├── system-prompt.ts    # Mentor persona and teaching guardrails
├── prompt-templates.ts # Pre-built conversation starters by topic
└── constants.ts        # Model list, app name, defaults
```

## Conventions
- All config values are exported as named constants
- System prompt changes MUST be documented in `.cursor/rules/system-design-architecture.mdc`
- Prompt templates follow the `PromptTemplate` interface defined in `prompt-templates.ts`
- Constants that might change between environments should use environment variables instead

## Files Summary

- **`system-prompt.ts`** — The complete system prompt that defines the LLM's mentor persona. Includes: teaching style (encouraging, adaptive, example-driven), topic boundaries (core LLM topics, adjacent topics, off-topic handling), meta-teaching capability (can explain its own prompt), and formatting guidelines (markdown, code blocks, math).

- **`prompt-templates.ts`** — 18 pre-built prompt templates organized into 8 categories: Fundamentals, Prompt Engineering, RAG, Agents, Orchestration, Fine-tuning, Evaluation, and Limitations. Also exports `TEMPLATE_CATEGORIES` for UI rendering.

- **`constants.ts`** — Application constants: `DEFAULT_MODEL` (gpt-5-mini), `AVAILABLE_MODELS` (model list with context window sizes), `APP_NAME`, and `APP_DESCRIPTION`.

## Tips & Key Notes
- The system prompt is the single most important file for controlling the LLM's behavior — review carefully before modifying
- When adding new prompt templates, ensure they cover a topic not already addressed and follow the existing quality standard
- The `AVAILABLE_MODELS` array uses `as const` for type safety — model IDs are literal types
- System prompt is imported server-side in `openai.ts` and client-side in `SystemPromptViewer.svelte`
