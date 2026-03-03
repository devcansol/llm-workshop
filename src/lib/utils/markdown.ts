import { Marked } from 'marked';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import python from 'highlight.js/lib/languages/python';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import yaml from 'highlight.js/lib/languages/yaml';
import sql from 'highlight.js/lib/languages/sql';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import markdown from 'highlight.js/lib/languages/markdown';
import go from 'highlight.js/lib/languages/go';
import rust from 'highlight.js/lib/languages/rust';
import java from 'highlight.js/lib/languages/java';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('python', python);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('json', json);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('yml', yaml);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('markdown', markdown);
hljs.registerLanguage('md', markdown);
hljs.registerLanguage('go', go);
hljs.registerLanguage('rust', rust);
hljs.registerLanguage('java', java);

const marked = new Marked({
	renderer: {
		code({ text, lang }: { text: string; lang?: string }) {
			const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
			let highlighted: string;
			try {
				highlighted =
					language !== 'plaintext'
						? hljs.highlight(text, { language }).value
						: escapeHtml(text);
			} catch {
				highlighted = escapeHtml(text);
			}
			return `<pre><code class="hljs language-${language}">${highlighted}</code></pre>`;
		},
		link({ href, title, text }: { href: string; title?: string | null; text: string }) {
			const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
			return `<a href="${escapeHtml(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`;
		}
	}
});

function escapeHtml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

function processKatex(content: string): string {
	// Block math: $$...$$
	content = content.replace(/\$\$([\s\S]*?)\$\$/g, (_match, math) => {
		try {
			const katex = (globalThis as Record<string, unknown>).__katex as
				| { renderToString: (s: string, opts: Record<string, boolean>) => string }
				| undefined;
			if (katex) {
				return katex.renderToString(math.trim(), { displayMode: true });
			}
			return `<div class="math-block">$$${escapeHtml(math.trim())}$$</div>`;
		} catch {
			return `<div class="math-block">$$${escapeHtml(math.trim())}$$</div>`;
		}
	});

	// Inline math: $...$  (but not $$)
	content = content.replace(/(?<!\$)\$(?!\$)(.*?)(?<!\$)\$(?!\$)/g, (_match, math) => {
		try {
			const katex = (globalThis as Record<string, unknown>).__katex as
				| { renderToString: (s: string, opts: Record<string, boolean>) => string }
				| undefined;
			if (katex) {
				return katex.renderToString(math.trim(), { displayMode: false });
			}
			return `<span class="math-inline">$${escapeHtml(math.trim())}$</span>`;
		} catch {
			return `<span class="math-inline">$${escapeHtml(math.trim())}$</span>`;
		}
	});

	return content;
}

export function renderMarkdown(content: string): string {
	if (!content) return '';

	let processed = processKatex(content);
	const result = marked.parse(processed);
	if (typeof result === 'string') {
		return result;
	}
	return '';
}
