---
description: Post-implementation code review for LLM Workshop changes
---

# Code Review Command

After implementing changes, run this review to verify quality, security, and compliance with LLM Workshop conventions.

## Steps

### 1. Type Check Verification
```bash
npm run check
```
- Must exit with 0 errors and 0 warnings
- If errors exist, fix them before proceeding with the review
- Document any type assertions or suppressions with justification

### 2. Identify Changed Files
- List all files that were created, modified, or deleted
- Categorize changes: components, services, stores, config, routes, types, utilities

### 3. Architecture Compliance
Review all changes against `.cursor/rules/system-design-architecture.mdc`:

- **Stateless server**: No server-side state was introduced
- **Data flow**: Client → API → OpenAI → SSE → Client pattern maintained
- **Component structure**: New components placed in correct directories
- **Store patterns**: State management follows established Svelte store conventions
- **Configuration**: Constants and config values in `src/lib/config/`, not hardcoded

### 4. OpenAI API Review
Review against `.cursor/rules/openai-api-conventions.mdc`:

- [ ] Responses API used (not Chat Completions)
- [ ] Streaming enabled for user-facing responses
- [ ] All error categories handled with user-friendly messages
- [ ] System prompt built server-side, not accepted from client
- [ ] Token usage extracted and forwarded to client
- [ ] Request validation performed (message format, length limits)
- [ ] No raw OpenAI errors exposed to client

### 5. Security Audit
Review against `.cursor/rules/debug-log-cleanup-rule.mdc`:

- [ ] No `OPENAI_API_KEY` in logs, client code, or error responses
- [ ] No `console.log` statements with sensitive data
- [ ] Error messages are generic and production-safe
- [ ] Markdown output is sanitized before HTML rendering
- [ ] External links have `rel="noopener noreferrer"`
- [ ] No `$env/static/private` imports in client-side code

### 6. Guardrail Review
Review against `.cursor/rules/llm-guardrails-rule.mdc`:

- [ ] Mentor persona unchanged or changes documented
- [ ] Topic guardrails at "moderate" level
- [ ] Meta-teaching capability preserved
- [ ] Prompt templates follow established structure
- [ ] System prompt changes documented in `system-design-architecture.mdc`

### 7. Code Quality
- [ ] TypeScript used throughout (no untyped JavaScript)
- [ ] Types defined in `src/lib/types/` and imported properly
- [ ] No `any` types without documented justification
- [ ] Functions have clear, descriptive names
- [ ] Complex logic has explanatory comments
- [ ] No duplicated code — shared logic extracted to utilities
- [ ] Error handling is comprehensive (no unhandled promise rejections)

### 8. Component Quality
- [ ] Components use `<script lang="ts">`
- [ ] Props are typed
- [ ] Event handlers are properly typed
- [ ] TailwindCSS used for styling (no inline styles or `<style>` blocks unless necessary)
- [ ] Components are focused (single responsibility)
- [ ] Accessibility basics: proper labels, keyboard navigation, aria attributes

### 9. Streaming & Performance
- [ ] SSE stream properly closed on completion and error
- [ ] Client handles stream interruption gracefully
- [ ] Markdown rendering debounced during streaming
- [ ] Heavy imports (highlight.js, katex) are selective, not full bundles
- [ ] No memory leaks from unclosed streams or event listeners

### 10. Documentation & README Updates
Review against `.cursor/rules/readme-rule.mdc` and `.cursor/rules/readme-todo-rule.mdc`:

- [ ] README files updated for all affected directories
- [ ] New files added to Files Summary sections
- [ ] Architecture changes documented in `system-design-architecture.mdc`
- [ ] No standalone documentation files created (README-only rule)

### 11. Summary Report
Produce a summary with:
- **Type check**: Pass/fail with error count
- **Files changed**: Count and categories
- **Architecture compliance**: Pass or deviations
- **Security audit**: Pass or issues found
- **Guardrail compliance**: Pass or issues found
- **Code quality**: Rating (excellent/good/needs improvement)
- **Performance**: Any concerns
- **Documentation**: README updates completed
- **Overall**: Approve, request changes, or block with reason
