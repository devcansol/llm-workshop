import { chatMessages, isStreaming, streamError } from '$lib/stores/chat';
import { get } from 'svelte/store';

export async function sendChatMessage(content: string) {
	streamError.set(null);
	chatMessages.addUserMessage(content);
	isStreaming.set(true);
	chatMessages.addAssistantMessage();

	try {
		const allMessages = get(chatMessages);
		const messagesToSend = allMessages
			.filter((m) => m.role === 'user' || (m.role === 'assistant' && m.content.length > 0))
			.slice(0, -1)
			.map((m) => ({ role: m.role, content: m.content }));

		const response = await fetch('/api/chat', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ messages: messagesToSend })
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({ error: 'Request failed.' }));
			throw new Error(errorData.error || 'Request failed.');
		}

		const reader = response.body?.getReader();
		if (!reader) throw new Error('No response stream available.');

		const decoder = new TextDecoder();
		let buffer = '';

		while (true) {
			const { done, value } = await reader.read();
			if (done) break;

			buffer += decoder.decode(value, { stream: true });
			const lines = buffer.split('\n');
			buffer = lines.pop() ?? '';

			let eventType = '';
			for (const line of lines) {
				if (line.startsWith('event: ')) {
					eventType = line.slice(7);
				} else if (line.startsWith('data: ')) {
					const data = line.slice(6);
					try {
						const parsed = JSON.parse(data);
						if (eventType === 'delta' && parsed.content) {
							chatMessages.appendToLastAssistant(parsed.content);
						} else if (eventType === 'usage') {
							chatMessages.setLastAssistantUsage({
								input_tokens: parsed.input_tokens,
								output_tokens: parsed.output_tokens,
								total_tokens: parsed.total_tokens
							});
						} else if (eventType === 'error') {
							streamError.set(parsed.message);
						}
					} catch {
						// skip malformed JSON
					}
				}
			}
		}
	} catch (err) {
		const msg = err instanceof Error ? err.message : 'Something went wrong.';
		streamError.set(msg);
	} finally {
		isStreaming.set(false);
	}
}
