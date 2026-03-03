# Utils

## Purpose
Pure utility functions used across the LLM Workshop application. These are stateless helpers with no side effects.

## Structure
```
utils/
├── markdown.ts   # Markdown parsing, syntax highlighting, and KaTeX math rendering
└── tokens.ts     # Token count formatting utilities
```

## Conventions
- Utility functions must be pure (no side effects, no store access)
- Each utility module focuses on a single domain
- Functions should be well-typed with explicit return types
- Heavy libraries (highlight.js, KaTeX) are imported selectively to minimize bundle size

## Files Summary

- **`markdown.ts`** — Converts markdown strings to sanitized HTML. Uses `marked` for markdown parsing, `highlight.js` for code syntax highlighting (14 languages registered selectively), and KaTeX for math expressions. The `renderMarkdown()` function is the primary export. Code blocks get language-specific highlighting, links open in new tabs with `rel="noopener noreferrer"`, and math expressions use `$...$` / `$$...$$` delimiters.

- **`tokens.ts`** — Formats token counts for display. `formatTokenCount()` converts numbers to human-readable strings (e.g., 1500 → "1.5k"). `formatUsageSummary()` formats a `TokenUsage` object as "Xk in / Yk out".

## Tips & Key Notes
- `highlight.js` languages are registered individually (not imported as a full bundle) to keep bundle size small. To add a new language, import it from `highlight.js/lib/languages/[name]` and register it
- KaTeX rendering uses a global reference pattern (`globalThis.__katex`) for lazy loading — it will fall back to showing raw LaTeX if KaTeX is not loaded
- The `renderMarkdown()` function is called on every streaming delta update — it is designed to handle partial markdown gracefully
- HTML in model output is escaped by `marked`'s default sanitization behavior
