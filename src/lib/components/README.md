# Components

## Purpose
Svelte UI components for the LLM Workshop application. Components are organized by domain to maintain clear separation of concerns.

## Structure
```
components/
├── chat/       # Core chat interface components
├── ui/         # General-purpose UI components (sidebar, buttons, etc.)
└── prompt/     # Prompt template and system prompt viewer components
```

## Conventions
- All components use `<script lang="ts">` for TypeScript
- Styling uses TailwindCSS utility classes directly on elements
- Props are typed with `export let` declarations
- Events use Svelte's `createEventDispatcher` for parent communication
- Components are focused on a single responsibility
- No inline `<style>` blocks — use TailwindCSS utilities

## Files Summary

### chat/
- `ChatWindow.svelte` — Main chat container: message list, scroll management, welcome screen, error display, input bar
- `MessageBubble.svelte` — Individual message rendering: user/assistant styling, markdown rendering, token usage display, streaming cursor
- `InputBar.svelte` — Text input with send button: auto-resize textarea, Enter-to-send, shift+Enter for newline
- `TypingIndicator.svelte` — Animated dots indicator shown while waiting for first streaming token

### ui/
- `Sidebar.svelte` — Left sidebar: new chat button, prompt template selector, system prompt viewer, session token stats

### prompt/
- `PromptTemplateSelector.svelte` — Expandable category list of pre-built prompt templates
- `SystemPromptViewer.svelte` — Toggle to show/hide the active system prompt (rendered as code block)

## Tips & Key Notes
- The `ChatWindow` component subscribes to stores directly — it does not receive messages as props
- `MessageBubble` re-renders markdown on every content update during streaming; the `renderMarkdown` utility handles this efficiently
- The `InputBar` uses a textarea (not input) to support multi-line messages with shift+Enter
- Prompt template selection triggers the same flow as typing a message — it calls `sendChatMessage()` from the page level
