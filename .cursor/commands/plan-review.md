---
description: Pre-implementation plan review for LLM Workshop changes
---

# Plan Review Command

Before implementing any change, run this review to ensure alignment with the LLM Workshop architecture and conventions.

## Steps

### 1. Scope Analysis
- Identify ALL files and directories that will be created, modified, or deleted
- Map out feature dependencies and cross-cutting concerns
- Estimate the impact on existing components and stores

### 2. Architecture Alignment
Check the proposed changes against `.cursor/rules/system-design-architecture.mdc`:

- **Session-based state**: Does this change maintain the stateless server principle? No server-side state should be introduced.
- **OpenAI integration**: Does this follow the Responses API patterns (streaming, error handling, token tracking)?
- **System prompt**: Are changes to the teaching persona or guardrails documented and justified?
- **Component hierarchy**: Does the new component fit the established component structure (`chat/`, `ui/`, `prompt/`)?
- **Data flow**: Does data flow correctly (client stores → API → OpenAI → SSE → client)?

### 3. Security Review
- **API key safety**: Verify `OPENAI_API_KEY` is only accessed in `+server.ts` files
- **Input validation**: Are user inputs validated before forwarding to OpenAI?
- **Output sanitization**: Is markdown output sanitized before rendering as HTML?
- **No sensitive data in logs**: Check for any console statements that might leak sensitive information

### 4. Performance Review
- **Streaming**: Are LLM responses streamed (not buffered)?
- **Bundle size**: Are heavy libraries (highlight.js, katex) imported selectively?
- **Re-renders**: Are Svelte components optimized to avoid unnecessary re-renders during streaming?
- **Token awareness**: Does the change consider context window limits?

### 5. Component & Code Reuse
- Check if similar components or utilities already exist in `src/lib/`
- Verify that shared types are used from `src/lib/types/`
- Ensure configuration values come from `src/lib/config/`
- Confirm store patterns align with existing stores in `src/lib/stores/`

### 6. OpenAI API Compliance
Review against `.cursor/rules/openai-api-conventions.mdc`:

- Uses Responses API (not Chat Completions)
- Streaming enabled for all user-facing responses
- Error handling covers all required error categories
- System prompt is server-side only
- Token usage is tracked and forwarded
- Request validation is performed before API calls

### 7. Guardrail Compliance
Review against `.cursor/rules/llm-guardrails-rule.mdc`:

- Teaching persona (mentor style) is maintained
- Topic guardrails remain at "moderate" level
- Meta-teaching capability is preserved
- Prompt templates follow the established structure

### 8. Documentation Requirements
- Identify all README files that will need updates
- Plan updates to `system-design-architecture.mdc` if architectural decisions are involved
- Ensure no standalone documentation files are planned (README-only rule)

### 9. Type Safety
- Plan for running `npm run check` after implementation
- Identify any new types that need to be added to `src/lib/types/`
- Consider TypeScript strictness implications

### 10. Summary Report
Produce a summary with:
- **Scope**: Files affected and changes planned
- **Architecture alignment**: Confirmed or deviations noted
- **Security**: Any concerns identified
- **Performance**: Any concerns identified
- **Documentation**: README updates needed
- **Risks**: Potential issues or trade-offs
- **Recommendation**: Proceed, modify plan, or reconsider approach
