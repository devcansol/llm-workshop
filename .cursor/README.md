# .cursor

## Purpose
Cursor IDE configuration for the LLM Workshop project. Contains rules that guide AI-assisted development and commands for common workflows.

## Structure
```
.cursor/
├── rules/       # Project-wide rules enforced during AI-assisted development
└── commands/    # Reusable command templates for plan reviews and code reviews
```

## Conventions
- Rules use `.mdc` format with YAML frontmatter (description, globs, alwaysApply)
- Commands use `.md` format with YAML frontmatter (description)
- Rules with `alwaysApply: true` are active for all files
- Rules with specific `globs` are active only for matching file patterns
- Architecture decisions go in `rules/system-design-architecture.mdc`

## Files Summary

### rules/
- **`system-design-architecture.mdc`** — Main architecture document: data flow, API design, session management, OpenAI integration patterns, component hierarchy, deployment strategy, security, and performance. The single source of truth for architectural decisions.
- **`readme-rule.mdc`** — Every directory must have a README with Purpose, Structure, Conventions, Files Summary, and Tips & Key Notes.
- **`readme-todo-rule.mdc`** — Every completed task must include a README update todo.
- **`documentation-readme-only.mdc`** — No standalone markdown docs — all documentation goes in READMEs or the system design architecture.
- **`type-check-requirement.mdc`** — `npm run check` must pass with 0 errors and 0 warnings after every task.
- **`debug-log-cleanup-rule.mdc`** — Security audit for debug logs: no API keys, no sensitive data in logs.
- **`openai-api-conventions.mdc`** — OpenAI Responses API patterns: streaming, error handling, system prompt management, token tracking, request validation.
- **`llm-guardrails-rule.mdc`** — Teaching persona (mentor), topic guardrail levels (core, adjacent, off-topic), meta-teaching capability, prompt template standards.

### commands/
- **`plan-review.md`** — Pre-implementation review checklist: scope analysis, architecture alignment, security, performance, OpenAI API compliance, guardrail compliance, documentation requirements.
- **`code-review.md`** — Post-implementation review checklist: type check verification, architecture compliance, security audit, guardrail review, code quality, streaming/performance, README updates.

## Tips & Key Notes
- The system-design-architecture rule is the most important file — it should be consulted before making any architectural decisions
- When making changes to the system prompt or teaching behavior, update both `llm-guardrails-rule.mdc` and `system-design-architecture.mdc`
- The plan-review and code-review commands mirror each other — plan-review is proactive (before implementation), code-review is retrospective (after implementation)
