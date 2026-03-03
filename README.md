# LLM Workshop

An AI-powered mentor for teaching intermediate software developers about Large Language Models. Built with SvelteKit, TailwindCSS, and OpenAI's Responses API.

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment file and add your OpenAI API key
cp .env.example .env
# Edit .env and set OPENAI_API_KEY=sk-your-key-here

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Tech Stack

- **Framework**: SvelteKit (TypeScript)
- **Styling**: TailwindCSS
- **LLM**: OpenAI Responses API (GPT-5-mini)
- **Markdown**: marked + highlight.js + KaTeX
- **Deployment**: Vercel (Node.js runtime)
- **State**: Session-based (no database, no auth)

## Features

- **Streaming Chat Interface** — Real-time token-by-token responses via SSE
- **Mentor Persona** — Encouraging, adaptive teaching style with moderate topic guardrails
- **Prompt Templates** — Pre-built conversation starters across 8 LLM topic categories
- **System Prompt Viewer** — Inspect the active system prompt (meta-teaching about prompt engineering)
- **Token Usage Display** — See input/output token counts per message and session totals
- **Rich Markdown Rendering** — Code syntax highlighting, math expressions, tables, and more

## Architecture

```
Browser (Session State)          SvelteKit Server (Vercel)         External
┌──────────────────────┐        ┌──────────────────────────┐      ┌────────────┐
│  Chat UI             │        │  /api/chat (POST)        │      │  OpenAI    │
│  Svelte Stores       │───────▶│  System Prompt Builder   │─────▶│  Responses │
│  Markdown Renderer   │◀───────│  OpenAI Service Layer    │◀─────│  API       │
│  Settings Panel      │  SSE   │  Error Handler           │ SSE  │            │
└──────────────────────┘        └──────────────────────────┘      └────────────┘
```

**Key design decisions:**
- **Stateless server**: All conversation state lives in browser memory (Svelte stores)
- **Stream everything**: LLM responses are streamed via Server-Sent Events
- **Secure by default**: API key is server-side only, all output is sanitized
- **Educate by design**: Token usage, system prompt viewer, and guardrails are teaching tools

## Directory Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── chat/              # ChatWindow, MessageBubble, InputBar, TypingIndicator
│   │   ├── ui/                # Sidebar
│   │   └── prompt/            # PromptTemplateSelector, SystemPromptViewer
│   ├── services/
│   │   ├── openai.ts          # OpenAI Responses API wrapper (server-side)
│   │   └── chat-client.ts     # Client-side streaming message sender
│   ├── stores/
│   │   ├── chat.ts            # Chat messages, streaming state, token totals
│   │   └── settings.ts        # Model selection, sidebar, system prompt visibility
│   ├── config/
│   │   ├── system-prompt.ts   # Mentor persona + guardrails
│   │   ├── prompt-templates.ts # Pre-built templates for 8 LLM topic categories
│   │   └── constants.ts       # Model list, app name, defaults
│   ├── types/
│   │   ├── chat.ts            # ChatMessage, TokenUsage, StreamEvent types
│   │   └── api.ts             # ChatRequest, validation constants
│   └── utils/
│       ├── markdown.ts        # Markdown + syntax highlighting + KaTeX rendering
│       └── tokens.ts          # Token count formatting
├── routes/
│   ├── +layout.svelte         # App shell, global CSS imports
│   ├── +page.svelte           # Main page (sidebar + chat window)
│   └── api/
│       └── chat/
│           └── +server.ts     # POST endpoint — validates, streams OpenAI responses
├── app.html                   # HTML template
├── app.css                    # TailwindCSS base + prose-chat styles
└── app.d.ts                   # SvelteKit type declarations
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | Your OpenAI API key |

## Development

```bash
npm run dev          # Start dev server
npm run check        # TypeScript + Svelte type checking (must pass with 0 errors)
npm run build        # Build for production
npm run preview      # Preview production build locally
```

## Deployment

Deployed on Vercel with `@sveltejs/adapter-vercel` (Node.js runtime).

1. Push to your git repository
2. Connect the repository in Vercel
3. Set `OPENAI_API_KEY` in Vercel environment variables
4. Deploy

## Cursor Rules & Commands

This project uses Cursor rules (`.cursor/rules/`) and commands (`.cursor/commands/`) for development guardrails:

**Rules:**
- `system-design-architecture.mdc` — Main architecture and design decisions document
- `readme-rule.mdc` — Every directory must have a README
- `readme-todo-rule.mdc` — README update required after every task
- `documentation-readme-only.mdc` — No standalone documentation files
- `type-check-requirement.mdc` — `npm run check` must pass with 0 errors
- `debug-log-cleanup-rule.mdc` — Security audit for debug logs
- `openai-api-conventions.mdc` — OpenAI Responses API usage patterns
- `llm-guardrails-rule.mdc` — Teaching persona and topic guardrail conventions

**Commands:**
- `plan-review.md` — Pre-implementation architecture review
- `code-review.md` — Post-implementation quality review
