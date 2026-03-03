import { writable, derived } from 'svelte/store';
import type { ChatMessage, TokenUsage } from '$lib/types/chat';

function createChatStore() {
	const { subscribe, set, update } = writable<ChatMessage[]>([]);

	return {
		subscribe,

		addUserMessage(content: string) {
			const message: ChatMessage = {
				role: 'user',
				content,
				timestamp: Date.now()
			};
			update((msgs) => [...msgs, message]);
		},

		addAssistantMessage() {
			const message: ChatMessage = {
				role: 'assistant',
				content: '',
				timestamp: Date.now()
			};
			update((msgs) => [...msgs, message]);
		},

		appendToLastAssistant(delta: string) {
			update((msgs) => {
				const last = msgs[msgs.length - 1];
				if (last?.role === 'assistant') {
					return [...msgs.slice(0, -1), { ...last, content: last.content + delta }];
				}
				return msgs;
			});
		},

		setLastAssistantUsage(usage: TokenUsage) {
			update((msgs) => {
				const last = msgs[msgs.length - 1];
				if (last?.role === 'assistant') {
					return [...msgs.slice(0, -1), { ...last, tokenUsage: usage }];
				}
				return msgs;
			});
		},

		clear() {
			set([]);
		}
	};
}

export const chatMessages = createChatStore();

export const isStreaming = writable(false);

export const streamError = writable<string | null>(null);

export const totalTokens = derived(chatMessages, ($messages) => {
	return $messages.reduce(
		(acc, msg) => {
			if (msg.tokenUsage) {
				acc.input += msg.tokenUsage.input_tokens;
				acc.output += msg.tokenUsage.output_tokens;
				acc.total += msg.tokenUsage.total_tokens;
			}
			return acc;
		},
		{ input: 0, output: 0, total: 0 }
	);
});
