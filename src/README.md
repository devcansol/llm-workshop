# src

## Purpose
Source code root for the LLM Workshop application. Contains all application code organized into reusable library modules (`lib/`) and SvelteKit routes (`routes/`).

## Structure
```
src/
├── lib/           # Shared library: components, services, stores, config, types, utils
├── routes/        # SvelteKit pages and API endpoints
├── app.html       # HTML template with meta tags and SvelteKit placeholders
├── app.css        # TailwindCSS directives and prose-chat component styles
└── app.d.ts       # SvelteKit global type declarations
```

## Conventions
- Application code goes in `lib/` (reusable) or `routes/` (page/endpoint specific)
- Global styles go in `app.css` — component styles use TailwindCSS utilities
- TypeScript strict mode is enforced via `tsconfig.json`

## Files Summary

- **`app.html`** — The HTML shell. Contains meta tags (viewport, description), favicon link, and SvelteKit template placeholders (`%sveltekit.head%`, `%sveltekit.body%`).

- **`app.css`** — Global styles. Imports TailwindCSS layers (base, components, utilities). Defines the `prose-chat` component class for styling markdown-rendered chat content (code blocks, headings, lists, tables, blockquotes, links).

- **`app.d.ts`** — SvelteKit ambient type declarations. Extends the `App` namespace for custom error, locals, page data, and platform types.

## Tips & Key Notes
- The `prose-chat` class in `app.css` is the primary styling mechanism for LLM-generated markdown content
- `app.html` sets `data-sveltekit-preload-data="hover"` for link preloading optimization
- See `lib/README.md` and `routes/README.md` for detailed documentation of each subdirectory
